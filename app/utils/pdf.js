import jsPDF from "jspdf";

export function generatePDF(reportData) {
  const { month, income, expense, balance, transactions } = reportData;

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text(`Monthly Finance Report - ${month}`, 10, 15);

  doc.setFontSize(14);
  doc.text(`Total Income: ₹${income}`, 10, 30);
  doc.text(`Total Expense: ₹${expense}`, 10, 40);
  doc.text(`Balance: ₹${balance}`, 10, 50);

  doc.setFontSize(16);
  doc.text("Transactions:", 10, 70);

  doc.setFontSize(11);

  let y = 85;

  transactions.forEach((t, index) => {
    if (y > 270) {
      doc.addPage();
      y = 15;
    }

    doc.text(
      `${index + 1}. ${t.date}  |  ${t.desc}  |  ${t.cat}  |  ₹${t.amt}  |  ${t.type}`,
      10,
      y
    );
    y += 8;
  });

  doc.save(`Finance_Report_${month}.pdf`);
}
