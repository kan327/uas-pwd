# UAS PWD - Universitas Indraprasta PGRI Management System

A dynamic web application for managing student and employee data at Universitas Indraprasta PGRI.

## 📋 Features

- **Student Data Input Form**: Add and manage student information (NPM, Name, Address)
- **Class Schedule Display**: View the weekly class schedule for students
- **Employee Salary Calculator**: Calculate employee salaries with overtime compensation and tax deductions
- **Responsive UI**: Clean, professional interface with organized layout

## 📁 Project Structure

```
UAS PWD/
├── index.html              # Main frameset page
├── header.html             # Header with university logo and info
├── menu.html               # Sidebar navigation menu
├── content.html            # Main content area for student data input
├── footer.html             # Footer section
├── jadwal.html             # Class schedule page
├── gaji.html               # Salary calculator page
├── style.css               # Global styles
├── style-table.css         # Table-specific styles
├── assets/
│   ├── style/
│   │   ├── style.css       # Additional styles
│   │   └── style-table.css # Table styles
│   ├── js/
│   │   └── gaji.js         # Salary calculation logic
│   └── img/
│       └── logo.png        # University logo
```

## 🛠 Technologies Used

- **HTML5**: Page structure and forms
- **CSS3**: Styling and layout
- **JavaScript**: Interactive features and calculations
- **HTML Frames**: Multi-frame layout structure

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor for modifications (VS Code, Sublime, etc.)

### Installation

1. Clone or download this repository:
```bash
git clone https://github.com/kan327/uas-pwd.git
```

2. Navigate to the project directory:
```bash
cd UAS\ PWD
```

3. Open `index.html` in your web browser

## 📖 Usage

### Main Menu Navigation
- **Input Data Mahasiswa**: Fill in student information form
- **Tampil Data Mahasiswa**: View student data (ready for implementation)
- **Jadwal Kuliah Mahasiswa**: Opens class schedule in a new window

### Class Schedule
View the weekly schedule with color-coded days and courses offered throughout the week.

### Salary Calculator
1. Enter base salary (Gaji Pokok)
2. Enter overtime hours (Jumlah Jam Lembur)
3. Click "Hitung Gaji" to calculate:
   - Total overtime pay
   - Gross salary
   - Tax (10%)
   - Net salary

## 📝 Features Details

### Student Data Input
- NPM (Nomor Pokok Mahasiswa - Student ID)
- Name
- Address
- Submit button for data entry

### Class Schedule
Displays courses scheduled across:
- Monday to Thursday
- Multiple time slots (08:00 - 14:30)
- Subjects include: Discrete Mathematics, Algorithms, Operating Systems, Web Programming, and more

### Salary Calculation
- **Overtime Rate**: Rp 20,000 per hour
- **Tax Rate**: 10% of gross salary
- **Formula**:
  - Total Overtime = Overtime Hours × Rp 20,000
  - Gross Salary = Base Salary + Total Overtime
  - Tax = Gross Salary × 10%
  - Net Salary = Gross Salary - Tax

## 🔧 Browser Compatibility

- ✅ Google Chrome
- ✅ Mozilla Firefox
- ✅ Microsoft Edge
- ✅ Safari

**Note**: This project uses HTML Frames which are deprecated. Consider migrating to modern layouts (CSS Grid, Flexbox) for future updates.

## 👥 Authors

- **Student ID**: 202433500074
- **Contributor**: Kanny Indira Baihaqi
- **Year**: 2026-01

## 📚 Course Information

**Course**: PWD (Pemrograman Web Dinamis - Dynamic Web Programming)  
**Institution**: Universitas Indraprasta PGRI  
**Assessment**: UAS (Ujian Akhir Semester - Final Examination)

## 📍 University Address

Jl. Nangka No.58 Tanjung Barat - Jaksel (South Jakarta)

## 📄 License

This project is created for educational purposes as part of the coursework for Universitas Indraprasta PGRI.

## 🤝 Contributing

This is an academic project. For improvements or modifications, please contact the authors.

## ⚠️ Notes

- The "Tampil Data Mahasiswa" feature is ready for future implementation
- HTML Frames are deprecated - consider modernizing the layout structure
- Ensure all asset paths are correctly configured for proper functionality

---

**Last Updated**: January 2026
