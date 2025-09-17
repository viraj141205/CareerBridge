# Resume Builder Setup Instructions

## PDF Generation Dependencies

The Resume Builder now supports PDF generation! To enable this feature, you need to install the required dependency.

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install the jsPDF library:
   ```bash
   npm install jspdf@^2.5.1
   ```

3. Restart your development server:
   ```bash
   npm run dev
   ```

## Features

### PDF Generation
- **Professional Layout**: Clean, structured PDF format
- **Multiple Pages**: Automatically handles content overflow
- **Styled Sections**: Professional formatting with colors and typography
- **Word Wrapping**: Intelligent text wrapping for long content
- **Fallback Support**: Falls back to text download if PDF generation fails

### Resume Sections
- Personal Information
- Professional Summary
- Work Experience
- Education
- Skills
- Projects
- Certifications

### Controls
- **Save Resume**: Saves to browser localStorage
- **Load Resume**: Loads previously saved resume data
- **Download PDF**: Generates and downloads professional PDF resume

## Usage

1. **Login as a Job Seeker**
2. **Navigate to Resume Builder** (available in navbar)
3. **Fill out all sections** with your information
4. **Save your progress** as you work
5. **Download as PDF** when ready

## Technical Details

- **Dynamic Import**: jsPDF is loaded dynamically to avoid build issues
- **Error Handling**: Graceful fallback to text download if PDF fails
- **Responsive Design**: Works on all device sizes
- **Local Storage**: Resume data persists between sessions

## Troubleshooting

If PDF generation fails:
1. Ensure jsPDF is installed: `npm install jspdf@^2.5.1`
2. Check browser console for errors
3. The system will automatically fall back to text download
4. Try refreshing the page and generating again

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Limited support (may fall back to text)
