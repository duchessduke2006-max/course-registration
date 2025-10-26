const { jsPDF } = window.jspdf;
const passportInput = document.getElementById('passport');
const passportPreview = document.getElementById('passport-preview');
const reviewPassport = document.getElementById('review-passport');
passportInput.addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = e => {
            passportPreview.src = e.target.result;
            reviewPassport.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

const courses = {
    'College of Management and social sciences': {
        'Accounting': {
            100: {
                'First Semester': [
                    { code: 'CSC 111', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 112', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 113', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 115', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 117', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 114', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 111', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 111', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        },
        'Mass Communication': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                 ]
            },
        },
        'Economics': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        },
        'Management': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        },
        'Public Administration': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        }
    },

    'College of Basic Health and Applied Sciences': {
        'Nursing': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            500: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        },
        'Biochemistry': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        },
        'Microbiology': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },

        },
    },
    'College of Computing': {
        'Department Of Computer Science': {
            100: { 
                'First Semester': [
                    { code: 'ANA 101', title: 'Introduction to Human Anatomy', unit: 3, status: 'C' },
                    { code: 'BIO 101', title: 'Basic Biology for Health Sciences', unit: 2, status: 'C' },
                    { code: 'CHM 101', title: 'General Chemistry I', unit: 3, status: 'C' },
                    { code: 'GST 111', title: 'Use of English I', unit: 2, status: 'C' },
                    { code: 'GST 121', title: 'Nigerian Peoples & Culture', unit: 2, status: 'C' }
                ],
                'Second Semester': [
                    { code: 'ANA 102', title: 'Advanced Human Anatomy', unit: 3, status: 'C' },
                    { code: 'BIO 102', title: 'Biochemistry for Health Sciences', unit: 3, status: 'C' },
                    { code: 'PHY 101', title: 'General Physics', unit: 3, status: 'C' }
                ]},

            200: { 
                'First Semester': [
                    { code: 'ANA 101', title: 'Introduction to Human Anatomy', unit: 3, status: 'C' },
                    { code: 'BIO 101', title: 'Basic Biology for Health Sciences', unit: 2, status: 'C' },
                    { code: 'CHM 101', title: 'General Chemistry I', unit: 3, status: 'C' },
                    { code: 'GST 111', title: 'Use of English I', unit: 2, status: 'C' },
                    { code: 'GST 121', title: 'Nigerian Peoples & Culture', unit: 2, status: 'C' }
                ],
                'Second Semester': [
                    { code: 'ANA 102', title: 'Advanced Human Anatomy', unit: 3, status: 'C' },
                    { code: 'BIO 102', title: 'Biochemistry for Health Sciences', unit: 3, status: 'C' },
                    { code: 'PHY 101', title: 'General Physics', unit: 3, status: 'C' }
                ] },

            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        },
    },

    'College of Humanities': {
        'English Studies': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        },
        'Philosophy': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        },
        'History and International Studies': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        }
    },

    'College of Law': {
        'Law': {
            100: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            200: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            300: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            400: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
            500: {
                'First Semester': [
                    { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'D' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ],
                'Second Semester': [
                     { code: 'CSC 311', title: 'System Analysis and Design', unit: 3, status: 'C' },
                    { code: 'CSC 312', title: 'Advanced Programming', unit: 3, status: 'C' },
                    { code: 'CSC 313', title: 'Computer Architecture and Organization', unit: 3, status: 'C' },
                    { code: 'CSC 315', title: 'Compiler Construction I', unit: 3, status: 'C' },
                    { code: 'CSC 317', title: 'Structured Programming', unit: 2, status: 'C' },
                    { code: 'CSC 314', title: 'Automata Theory, Computability and Formal Languages', unit: 3, status: 'C' },
                    { code: 'ESP 311', title: 'Introduction to Entrepreneurial Studies', unit: 2, status: 'R' },
                    { code: 'MTH 311', title: 'Linear Algebra', unit: 3, status: 'C' }
                ]
            },
        }
    }
};



const collegeSelect = document.getElementById('college');
const departmentSelect = document.getElementById('department');
const levelSelect = document.getElementById('level');
const semesterSelect = document.getElementById('semester');
const coursesSection = document.getElementById('courses-section');
const coursesTableBody = document.querySelector('#courses-table tbody');
const totalUnitsSpan = document.getElementById('total-units');

collegeSelect.addEventListener('change', () => {
    departmentSelect.innerHTML = '<option value="">Select Department</option>';
    if (collegeSelect.value && courses[collegeSelect.value]) {
        Object.keys(courses[collegeSelect.value]).forEach(dep => {
            const opt = document.createElement('option');
            opt.value = dep;
            opt.textContent = dep;
            departmentSelect.appendChild(opt);
        });
    }
});

semesterSelect.addEventListener('change', () => {
    const college = collegeSelect.value;
    const dept = departmentSelect.value;
    const level = levelSelect.value;
    const semester = semesterSelect.value;

    if (college && dept && level && semester && courses[college][dept][level][semester]) {
        coursesSection.style.display = 'block';
        coursesTableBody.innerHTML = '';

        courses[college][dept][level][semester].forEach((c, index) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${index + 1}</td><td>${c.code}</td><td>${c.title}</td><td>${c.unit}</td><td>${c.status}</td><td><input type='checkbox' data-unit='${c.unit}'></td>`;
            coursesTableBody.appendChild(tr);
        });

        document.querySelectorAll('#courses-table input[type=checkbox]').forEach(chk => {
            chk.addEventListener('change', () => {
                let totalUnits = 0;
                document.querySelectorAll('#courses-table input[type=checkbox]:checked').forEach(sel => {
                    totalUnits += parseInt(sel.dataset.unit);
                });
                totalUnitsSpan.textContent = totalUnits;
            });
        });
    }
});



const reviewBtn = document.getElementById('review-btn');
const reviewSection = document.getElementById('review-section');
const downloadBtn = document.getElementById('download-btn');

reviewBtn.addEventListener('click', () => {
    document.getElementById('r-name').textContent = document.getElementById('name').value;
    document.getElementById('r-matric').textContent = document.getElementById('matric').value;
    document.getElementById('r-college').textContent = collegeSelect.value;
    document.getElementById('r-department').textContent = departmentSelect.value;
    document.getElementById('r-level').textContent = levelSelect.value;
    document.getElementById('r-semester').textContent = semesterSelect.value;
    document.getElementById('r-session').textContent = document.getElementById('session').value;
    document.getElementById('r-program').textContent = document.getElementById('program').value;

    const rCoursesBody = document.getElementById('r-courses');
    rCoursesBody.innerHTML = '';
    let total = 0;

    document.querySelectorAll('#courses-table input[type=checkbox]:checked').forEach(chk => {
        const row = chk.closest('tr');
        const code = row.children[1].textContent;
        const title = row.children[2].textContent;
        const unit = row.children[3].textContent;
        const status = row.children[4].textContent; 
        total += parseInt(unit);

        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${rCoursesBody.children.length + 1}</td><td>${code}</td><td>${title}</td><td>${unit}</td><td>${status}</td><td></td>`;
        rCoursesBody.appendChild(tr);
    });
    document.getElementById('r-total').textContent = total;

    reviewSection.style.display = 'block';
    downloadBtn.style.display = 'inline-block';

  

    reviewSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});


downloadBtn.addEventListener('click', async () => {
    const reviewEl = document.getElementById('review-section');
    const canvas = await html2canvas(reviewEl, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('course_registration.pdf');
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});