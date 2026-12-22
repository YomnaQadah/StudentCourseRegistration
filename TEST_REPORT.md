Part 5: Testing and Code Quality

Project: Student Course Registration System (HTML, CSS, JavaScript)
Tools: Jest (testing), ESLint (code quality)

How to run
npm install
npm test
npm run lint
Test cases and results

Before TC1 to TC7, the system holds student 1 (Ali) and course 101 (Software Engineering).

ID	Scenario	Input	Expected result	Result
TC1	Successful registration	student 1, course 101	Registration successful!	Pass
TC2	Duplicate registration	student 1, course 101, twice	Student is already registered in this course!	Pass
TC3	Unknown student	student 99, course 101	Student not found!	Pass
TC4	Unknown course	student 1, course 999	Course not found!	Pass
TC5	Duplicate student ID	add student 1 again	Student ID already exists!	Pass
TC6	Duplicate course ID	add course 101 again	Course ID already exists!	Pass
TC7	List a student's courses	student 1 after registering	Software Engineering	Pass
Test output
PASS tests/registration.test.js
  ✓ TC1: registers an existing student in an existing course (2 ms)
  ✓ TC2: rejects registering the same course twice
  ✓ TC3: rejects an unknown student
  ✓ TC4: rejects an unknown course
  ✓ TC5: rejects a duplicate student ID
  ✓ TC6: rejects a duplicate course ID
  ✓ TC7: lists the courses a student registered (1 ms)

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
Snapshots:   0 total
Time:        0.167 s, estimated 1 s
Ran all test suites.
ESLint results

First run:


js/Course.js
  1:7  error  'Course' is defined but never used  no-unused-vars

js/Registration.js
  1:7  error  'Registration' is defined but never used  no-unused-vars

js/Student.js
  1:7  error  'Student' is defined but never used  no-unused-vars

js/main.js
    3:20  error  'Registration' is not defined  no-undef
   35:25  error  'Student' is not defined       no-undef
  133:24  error  'Course' is not defined        no-undef

✖ 6 problems (6 errors, 0 warnings)

Explanation: the classes are declared in separate files and shared through script tags, which ESLint cannot see when it checks one file at a time. These were configuration issues, not runtime bugs. After declaring the shared names in eslint.config.js, ESLint finished with no errors or warnings (exit code 0).

Problems found
Jest could not import the classes. A guarded module.exports line was added to each class file.
Unsafe HTML output (open, found by reading the code). main.js inserts student and course names using innerHTML, so a name containing HTML is treated as page code. Suggested fix: build the elements and set textContent.
Limits of these tests. They cover the classes, not main.js (the forms and page display). Input validation is in main.js, so it is not tested here.