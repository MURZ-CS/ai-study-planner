from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from io import BytesIO
import base64

class PDFService:
    """Generate professional PDF study plans"""
    
    @staticmethod
    def generate_study_plan_pdf(plan_data: dict, user_name: str = "Student") -> str:
        """
        Generate PDF and return as base64 string for download
        
        This demonstrates:
        - Dynamic PDF generation
        - Professional document formatting
        - Binary data handling in APIs
        """
        buffer = BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=letter, topMargin=0.5*inch)
        styles = getSampleStyleSheet()
        story = []
        
        # Custom styles
        title_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor('#1E3A8A'),
            spaceAfter=30,
            alignment=1  # Center alignment
        )
        
        heading_style = ParagraphStyle(
            'CustomHeading',
            parent=styles['Heading2'],
            fontSize=16,
            textColor=colors.HexColor('#3B82F6'),
            spaceAfter=12,
            spaceBefore=12
        )
        
        # Title
        story.append(Paragraph(f"AI Study Plan for {user_name}", title_style))
        story.append(Spacer(1, 0.2*inch))
        
        # Total Study Hours
        story.append(Paragraph(f"Total Study Hours: {plan_data['total_study_hours']}", heading_style))
        story.append(Spacer(1, 0.1*inch))
        
        # Subject Priorities Table
        story.append(Paragraph("Subject Priorities", heading_style))
        priority_data = [["Subject", "Priority Level"]]
        for subject, priority in plan_data['subject_priorities'].items():
            priority_data.append([subject, priority])
        
        priority_table = Table(priority_data, colWidths=[2.5*inch, 3.5*inch])
        priority_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#3B82F6')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 12),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.grey)
        ]))
        story.append(priority_table)
        story.append(Spacer(1, 0.2*inch))
        
        # Daily Schedule
        story.append(Paragraph("Daily Study Schedule", heading_style))
        for day, schedule in plan_data['daily_schedule'].items():
            story.append(Paragraph(f"<b>{day.replace('_', ' ').title()}</b>", styles['Heading4']))
            story.append(Paragraph(schedule.replace('\n', '<br/>'), styles['Normal']))
            story.append(Spacer(1, 0.1*inch))
        
        # Revision Plan
        story.append(Paragraph("Revision Strategy", heading_style))
        for item in plan_data['revision_plan']:
            story.append(Paragraph(f"• {item}", styles['Normal']))
        
        # AI Insights
        story.append(Paragraph("AI Insights & Recommendations", heading_style))
        story.append(Paragraph(plan_data['ai_insights'], styles['Normal']))
        
        # Build PDF
        doc.build(story)
        buffer.seek(0)
        
        # Convert to base64 for easy transmission
        pdf_base64 = base64.b64encode(buffer.getvalue()).decode('utf-8')
        return pdf_base64