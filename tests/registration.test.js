const Student = require("../js/Student");
const Course = require("../js/Course");
const Registration = require("../js/Registration");

let system;

beforeEach(() => {
    system = new Registration();
    system.addStudent(new Student(1, "Ali"));
    system.addCourse(new Course(101, "Software Engineering"));
});

test("TC1: registers an existing student in an existing course", () => {
    expect(system.registerStudent(1, 101)).toBe("Registration successful!");
    expect(system.registrations).toHaveLength(1);
});

test("TC2: rejects registering the same course twice", () => {
    system.registerStudent(1, 101);
    expect(system.registerStudent(1, 101)).toBe("Student is already registered in this course!");
    expect(system.registrations).toHaveLength(1);
});

test("TC3: rejects an unknown student", () => {
    expect(system.registerStudent(99, 101)).toBe("Student not found!");
    expect(system.registrations).toHaveLength(0);
});

test("TC4: rejects an unknown course", () => {
    expect(system.registerStudent(1, 999)).toBe("Course not found!");
    expect(system.registrations).toHaveLength(0);
});

test("TC5: rejects a duplicate student ID", () => {
    expect(system.addStudent(new Student(1, "Sara"))).toBe("Student ID already exists!");
    expect(system.students).toHaveLength(1);
});

test("TC6: rejects a duplicate course ID", () => {
    expect(system.addCourse(new Course(101, "Databases"))).toBe("Course ID already exists!");
    expect(system.courses).toHaveLength(1);
});

test("TC7: lists the courses a student registered", () => {
    system.registerStudent(1, 101);
    expect(system.displayStudentCourses(1).map(c => c.name)).toEqual(["Software Engineering"]);
});