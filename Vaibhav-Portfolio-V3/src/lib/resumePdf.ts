import {
  profile, jobs, education, skillGroups, projects, achievements,
  fill, bulletText, bulletOnResume, fmtMonth,
} from "./data";

const clean = (s: string) => s
  .replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
  .replace(/[–—]/g, "-").replace(/…/g, "...")
  .replace(/[•✦]/g, "-")
  .replace(/[^\x09\x0A\x0D\x20-\x7E\u00A0-\u00FF]/g, "");

const range = (s: string, e: string | null) => `${fmtMonth(s)} - ${e ? fmtMonth(e) : "Present"}`;

/** Generates a compact, selectable-text, single-page A4 resume from the portfolio JSON. */
export async function createResumePdf(): Promise<Blob> {
  const { jsPDF } = await import("jspdf");
  const pageW = 595.28;
  const pageH = 841.89;
  const margin = 30;
  const contentW = pageW - margin * 2;
  const bottom = pageH - margin;

  const render = (scale: number) => {
    const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
    doc.setFillColor(232, 102, 75);
    doc.rect(0, 0, pageW, 6, "F");
    let y = margin;
    const ink: [number, number, number] = [31, 36, 48];
    const muted: [number, number, number] = [92, 100, 116];
    const font = (size: number, style: "normal" | "bold" | "italic" = "normal", color = ink) => {
      doc.setFont("helvetica", style);
      doc.setFontSize(size * scale);
      doc.setTextColor(...color);
    };
    const para = (text: string, size = 7.8, x = margin, width = contentW, style: "normal" | "bold" | "italic" = "normal", color = ink, gap = 1.1) => {
      font(size, style, color);
      const lines = doc.splitTextToSize(clean(text), width) as string[];
      const h = size * scale * gap;
      lines.forEach((t) => { y += h; doc.text(t, x, y); });
      return lines.length * h;
    };
    const section = (title: string) => {
      y += 5 * scale;
      font(9.2, "bold", [194, 78, 58]);
      y += 10 * scale;
      doc.text(title.toUpperCase(), margin, y);
      doc.setDrawColor(232, 102, 75);
      doc.setLineWidth(0.55);
      doc.line(margin, y + 3, pageW - margin, y + 3);
      y += 6 * scale;
    };
    const headingRow = (left: string, right: string, size = 8.2, style: "normal" | "bold" | "italic" = "bold", color = ink) => {
      const rightW = right ? Math.min(112, doc.getTextWidth(clean(right)) + 2) : 0;
      const leftW = contentW - rightW - (right ? 10 : 0);
      font(size, style, color);
      const ls = doc.splitTextToSize(clean(left), leftW) as string[];
      const h = size * scale * 1.18;
      ls.forEach((t) => { y += h; doc.text(t, margin, y); });
      if (right) {
        font(size - 0.4, "normal", muted);
        doc.text(clean(right), pageW - margin, y - (ls.length - 1) * h, { align: "right" });
      }
      return ls.length * h;
    };
    const bullet = (text: string, size = 7.25) => {
      font(size);
      const indent = 10;
      const lines = doc.splitTextToSize(clean(text), contentW - indent) as string[];
      const h = size * scale * 1.14;
      lines.forEach((t, i) => {
        y += h;
        if (i === 0) {
          doc.setFillColor(...ink);
          doc.circle(margin + 2.5, y - 2.4, 1.15, "F");
        }
        doc.text(t, margin + indent, y);
      });
      return lines.length * h;
    };

    // Header
    font(19.5, "bold");
    y += 21 * scale;
    doc.text(clean(profile.name), pageW / 2, y, { align: "center" });
    font(8.8, "normal", muted);
    y += 12 * scale;
    doc.text(clean(profile.resume.title), pageW / 2, y, { align: "center" });

    const c = profile.contact;
    const contacts: { label: string; url?: string }[] = [];
    if (c.email) contacts.push({ label: c.email, url: `mailto:${c.email}` });
    if (c.phone) contacts.push({ label: c.phone });
    if (profile.social.linkedin) contacts.push({ label: "LinkedIn", url: profile.social.linkedin });
    if (profile.social.github) contacts.push({ label: "GitHub", url: profile.social.github });
    if (profile.website) contacts.push({ label: profile.website.replace(/^https?:\/\//, "").replace(/\/$/, ""), url: profile.website });
    if (profile.location) contacts.push({ label: profile.location });
    font(7.1, "normal", muted);
    const separator = "  |  ";
    const widths = contacts.map((item) => doc.getTextWidth(clean(item.label)));
    const total = widths.reduce((a, b) => a + b, 0) + doc.getTextWidth(separator) * Math.max(0, contacts.length - 1);
    let x = (pageW - total) / 2;
    y += 13 * scale;
    contacts.forEach((item, i) => {
      const label = clean(item.label);
      if (item.url) {
        font(7.1, "normal", [40, 80, 180]);
        doc.textWithLink(label, x, y, { url: item.url });
      } else {
        font(7.1, "normal", muted);
        doc.text(label, x, y);
      }
      x += widths[i];
      if (i < contacts.length - 1) {
        font(7.1, "normal", muted);
        doc.text(separator, x, y);
        x += doc.getTextWidth(separator);
      }
    });

    section("Professional Summary");
    para(fill(profile.resume.summary), 7.65);

    section("Technical Skills");
    for (const group of skillGroups) {
      const items = group.items.filter((item) => item.resume).map((item) => item.name).join(", ");
      if (!items) continue;
      font(7.25, "bold");
      const labelW = 105;
      const labelLines = doc.splitTextToSize(clean(group.title), labelW - 5) as string[];
      font(7.25);
      const itemLines = doc.splitTextToSize(clean(items), contentW - labelW) as string[];
      const rows = Math.max(labelLines.length, itemLines.length);
      const h = 8.6 * scale;
      const startY = y;
      labelLines.forEach((t, i) => {
        font(7.25, "bold");
        doc.text(t, margin, startY + h * (i + 1));
      });
      itemLines.forEach((t, i) => {
        font(7.25);
        doc.text(t, margin + labelW, startY + h * (i + 1));
      });
      y += rows * h + 1.2 * scale;
    }

    section("Professional Experience");
    jobs.forEach((job, index) => {
      if (index) y += 2.2 * scale;
      headingRow(job.role, range(job.start, job.end), 8.15, "bold");
      headingRow(`${job.company}${job.client ? ` | Client: ${job.client}` : ""}`, job.location ?? "", 7.35, "italic", muted);
      job.bullets.filter(bulletOnResume).forEach((entry) => bullet(bulletText(entry)));
    });

    const resumeProjects = projects.filter((project) => project.resume);
    if (resumeProjects.length) {
      section("Selected Projects");
      resumeProjects.slice(0, 3).forEach((project) => {
        headingRow(project.title, "", 7.7, "bold");
        bullet(project.summary, 7.0);
      });
    }

    const resumeAchievements = achievements.filter((achievement) => achievement.resume);
    if (resumeAchievements.length) {
      section("Achievements & Certifications");
      resumeAchievements.forEach((achievement) => bullet(`${achievement.title}: ${achievement.text}`, 7.0));
    }

    section("Education");
    education.forEach((item, index) => {
      if (index) y += 1.5 * scale;
      headingRow(item.degree, range(item.start, item.end) + (!item.end && item.expectedEnd ? ` (Expected ${item.expectedEnd})` : ""), 7.7, "bold");
      headingRow(item.institution, item.location ?? "", 7.0, "normal", muted);
      if (item.note && item.id === "diploma") para(item.note, 6.7, margin, contentW, "italic", muted, 1.05);
    });

    doc.setProperties({ title: `${profile.name} - Resume`, author: profile.name, subject: "ATS-friendly resume" });
    return { doc, y };
  };

  // Use the available A4 height instead of leaving a large blank lower half.
  // Grow typography until the next step would overflow, then keep the last safe render.
  let result = render(1);
  let best = result;
  for (let scale = 1.05; scale <= 1.55; scale += 0.05) {
    const candidate = render(Number(scale.toFixed(2)));
    if (candidate.y <= bottom - 12) {
      best = candidate;
    } else {
      break;
    }
  }
  result = best;

  // Defensive fallback for unusually long future content: compress only as much as needed.
  if (result.y > bottom) {
    for (const scale of [0.96, 0.92, 0.88, 0.84, 0.80, 0.76]) {
      const candidate = render(scale);
      if (candidate.y <= bottom) {
        result = candidate;
        break;
      }
    }
  }
  if (result.y > bottom) {
    throw new Error("Resume content exceeds one A4 page. Shorten a few resume-enabled bullets or projects in the JSON data.");
  }
  return result.doc.output("blob") as Blob;
}
