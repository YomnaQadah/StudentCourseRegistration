class Student {

    constructor(id, name) {

        this.id = id;
        this.name = name;

    }

    displayInfo() {

        return `ID: ${this.id} - Name: ${this.name}`;

    }

}
if (typeof module !== "undefined") {
    module.exports = Student;
}
