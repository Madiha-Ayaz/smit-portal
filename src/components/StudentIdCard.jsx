import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import '../styles/StudentIdCard.css';

const StudentIdCard = ({ studentData }) => {
  const idCardRef = useRef();
  const {
    studentId,
    name,
    fatherName,
    age,
    courseName,
    timing,
    email,
    phone,
    address,
    dateOfBirth,
    registrationDate
  } = studentData;

  // Format the registration date
  const formattedRegistrationDate = new Date(registrationDate).toLocaleDateString();

  const downloadPDF = async () => {
    const element = idCardRef.current;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    if (heightLeft >= 0) {
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position - pageHeight, imgWidth, imgHeight);
    }

    pdf.save(`Student-ID-${studentId}.pdf`);
  };

  return (
    <div>
      <div ref={idCardRef} className="student-id-card">
        <div className="id-card-header">
          <h2>STUDENT ID CARD</h2>
        </div>

        <div className="id-card-content">
          <div className="id-card-photo">
            <div className="photo-placeholder">PHOTO</div>
          </div>

          <div className="id-card-details">
            <div className="id-card-row">
              <span className="id-card-label">Student ID:</span>
              <span className="id-card-value">{studentId}</span>
            </div>

            <div className="id-card-row">
              <span className="id-card-label">Name:</span>
              <span className="id-card-value">{name}</span>
            </div>

            <div className="id-card-row">
              <span className="id-card-label">Father's Name:</span>
              <span className="id-card-value">{fatherName}</span>
            </div>

            <div className="id-card-row">
              <span className="id-card-label">Age:</span>
              <span className="id-card-value">{age}</span>
            </div>

            {dateOfBirth && (
              <div className="id-card-row">
                <span className="id-card-label">DOB:</span>
                <span className="id-card-value">{new Date(dateOfBirth).toLocaleDateString()}</span>
              </div>
            )}

            <div className="id-card-row">
              <span className="id-card-label">Course:</span>
              <span className="id-card-value">{courseName}</span>
            </div>

            <div className="id-card-row">
              <span className="id-card-label">Timing:</span>
              <span className="id-card-value">{timing}</span>
            </div>

            {email && (
              <div className="id-card-row">
                <span className="id-card-label">Email:</span>
                <span className="id-card-value">{email}</span>
              </div>
            )}

            {phone && (
              <div className="id-card-row">
                <span className="id-card-label">Phone:</span>
                <span className="id-card-value">{phone}</span>
              </div>
            )}

            {address && (
              <div className="id-card-row">
                <span className="id-card-label">Address:</span>
                <span className="id-card-value">{address}</span>
              </div>
            )}

            <div className="id-card-row">
              <span className="id-card-label">Registration Date:</span>
              <span className="id-card-value">{formattedRegistrationDate}</span>
            </div>
          </div>
        </div>

        <div className="id-card-footer">
          <div className="id-card-qr">
            <div className="qr-placeholder">QR CODE</div>
          </div>
          <div className="id-card-signature">
            <div className="signature-line">Signature</div>
          </div>
        </div>
      </div>

      <div className="id-card-actions">
        <button onClick={downloadPDF} className="download-pdf-btn">
          Download PDF
        </button>
      </div>
    </div>
  );
};

export default StudentIdCard;