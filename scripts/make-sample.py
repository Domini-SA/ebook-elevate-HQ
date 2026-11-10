# Gera public/samples/elevate-hq-sample.pdf: amostra-modelo (capa, diretório, andar 4 e uma página do The Daily Pass).
# FICTÍCIO: trocar pelo PDF real antes de publicar (09). Precisa de fpdf2 (pip install fpdf2).
# Rodar da raiz: python scripts/make-sample.py
import os

from fpdf import FPDF

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "samples", "elevate-hq-sample.pdf")

AMBER = (255, 174, 0)
INK = (18, 10, 8)
SOFT = (74, 61, 56)
RED = (232, 57, 29)
DOOR = (201, 205, 210)

FLOORS = [("G", "Sleep"), ("2", "Mornings"), ("3", "Energy"), ("4", "One Habit"), ("5", "Calendar"),
          ("6", "Email"), ("7", "Deep Work Suite"), ("8", "Meetings"), ("9", "Breaks"), ("10", "Weekly Review"),
          ("11", "Quarter Plan"), ("PH", "Year Review")]


def disc(pdf, x, y, r, label, lit=False):
    pdf.set_fill_color(*(RED if lit else INK))
    pdf.ellipse(x - r, y - r, 2 * r, 2 * r, style="F")
    pdf.set_text_color(*((255, 255, 255) if lit else AMBER))
    pdf.set_font("Helvetica", style="B", size=r * 1.6)
    pdf.set_xy(x - r, y - r * 0.55)
    pdf.cell(2 * r, r * 1.1, label, align="C")


def build():
    pdf = FPDF(format="A5")
    pdf.set_auto_page_break(False)
    pdf.set_title("Elevate HQ - sample")
    pdf.set_author("Elevate HQ")

    # Capa
    pdf.add_page()
    pdf.set_fill_color(*INK)
    pdf.rect(0, 0, 148, 210, style="F")
    pdf.set_font("Courier", style="B", size=9)
    pdf.set_text_color(255, 255, 255)
    pdf.text(14, 20, "12 FLOORS")
    disc(pdf, 124, 22, 10, "G", lit=True)
    pdf.set_text_color(*AMBER)
    pdf.set_font("Helvetica", style="B", size=40)
    pdf.set_xy(14, 110)
    pdf.multi_cell(120, 15, "THE\nGROUND\nFLOOR\nMETHOD")
    pdf.set_font("Courier", size=7)
    pdf.set_text_color(255, 255, 255)
    pdf.text(14, 200, "SAMPLE - ELEVATE HQ - EBOOKELEVATEHQ.COM")

    # Diretório
    pdf.add_page()
    pdf.set_fill_color(*AMBER)
    pdf.rect(0, 0, 148, 210, style="F")
    pdf.set_text_color(*INK)
    pdf.set_font("Helvetica", style="B", size=26)
    pdf.text(14, 26, "THE DIRECTORY")
    y = 40
    for label, name in FLOORS:
        disc(pdf, 22, y, 5, label, lit=(label == "4"))
        pdf.set_text_color(*INK)
        pdf.set_font("Courier", style="B", size=10)
        pdf.text(32, y + 1.5, name.upper())
        y += 13.5

    # Andar 4
    pdf.add_page()
    pdf.set_text_color(*SOFT)
    pdf.set_font("Courier", style="B", size=8)
    pdf.text(14, 18, "CHAPTER 4")
    pdf.set_text_color(*INK)
    pdf.set_font("Helvetica", style="B", size=22)
    pdf.text(14, 30, "Floor 4 - One Habit")
    pdf.set_font("Helvetica", size=10.5)
    pdf.set_xy(14, 40)
    pdf.multi_cell(120, 5.6,
                   "Most habit lists fail on the second day, not the first. The first day runs on interest. The second "
                   "runs on a door: a fixed time and a fixed place where the habit starts without a decision.\n\n"
                   "So this floor asks for one habit, not five. Pick it, give it a door, and do the smallest version "
                   "once. Two minutes counts. The planner will ask again tomorrow.")
    pdf.set_fill_color(*RED)
    pdf.rect(14, 104, 1.6, 12, style="F")
    pdf.set_font("Helvetica", style="B", size=10.5)
    pdf.set_xy(19, 104)
    pdf.multi_cell(115, 6, "If you miss a day, press the same floor again. Nobody counts the gap.")
    pdf.set_font("Courier", size=8)
    pdf.set_text_color(*SOFT)
    pdf.text(124, 200, "p. 34")

    # The Daily Pass
    pdf.add_page()
    pdf.set_fill_color(*AMBER)
    pdf.rect(0, 0, 148, 26, style="F")
    pdf.set_text_color(*INK)
    pdf.set_font("Helvetica", style="B", size=20)
    pdf.text(14, 17, "THE DAILY PASS")
    pdf.set_font("Courier", style="B", size=8)
    pdf.text(14, 40, "FLOOR")
    pdf.text(70, 40, "WEEK 1 - DAY 4")
    pdf.set_font("Helvetica", style="B", size=54)
    pdf.text(12, 66, "4")
    y = 86
    pdf.set_draw_color(*INK)
    pdf.set_line_width(0.6)
    for step in ["Pick the habit", "Give it a door: when and where", "Do it once, two minutes"]:
        pdf.rect(14, y - 4.5, 5, 5)
        pdf.set_font("Helvetica", size=11)
        pdf.text(23, y, step)
        pdf.set_draw_color(*DOOR)
        pdf.line(14, y + 5, 134, y + 5)
        pdf.set_draw_color(*INK)
        y += 14
    pdf.set_font("Courier", style="B", size=8)
    pdf.text(14, y + 6, "WRITE THE DOOR HERE:")
    pdf.set_draw_color(*DOOR)
    pdf.line(14, y + 18, 134, y + 18)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    pdf.output(OUT)
    print(OUT, pdf.page_no(), "pages")


if __name__ == "__main__":
    build()
