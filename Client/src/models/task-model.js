class Task {
  title; description; expirationDate; isFinished;

  constructor(title, description, expirationDate, isFinished) {
    this.title = title;
    this.description = description;
    this.expirationDate = expirationDate;
    this.isFinished = isFinished;
  }

  static standardizeDates(document) {
    return {
      ...document,
      "expirationDate": new Date(document.expirationDate).toISOString().split("T")[0]
    };
  }
}

export default Task;
