class Task{
    private id: number;
    private title: string;
    private desc: string;
    private status: boolean;

    public constructor(id: number, title: string, desc: string){
        this.id = id;
        this.title = title;
        this.desc = desc;
        this.status = false;
    }

    public setId(id: number): void{
        this.id = id;
    }

    public setTitle(title: string): void{
        this.title = title;
    }

    public setDesc(desc: string): void{
        this.desc = desc;
    }

    public setStatus(status: boolean): void{
        this.status = status
    }

    public getId(): number{
        return this.id;
    }

    public getTitle(): string{
        return this.title
    }

    public getDesc(): string{
        return this.desc
    }

    public getStatus(): string{
        if (this.status){
            return "Виконано"
        }
        return "Виконується"
    }
}

let tasks: Task[] = [];

function addTask(title: string, desc: string): void{
    let task: Task = new Task(tasks.length, title, desc)
    tasks.push(task)
}

function removeTask(id: number): void {
    const taskID = tasks.findIndex(task => task.getId() == id);
    if (taskID != -1) {
        tasks.splice(taskID, 1);
    }
}

function markTaskAsCompleted(id: number): void {
    const task = tasks.find(t => t.getId() === id);
    if (task) {task.setStatus(true);}
}

function listTasks(): void {
    for (let task of tasks) {
        console.log(`Назва: ${task.getTitle()}, Стан: ${task.getStatus()}`);
    }
}

function listCompletedTasks(): void {
    console.log("Виконані:");
    for (let task of tasks) {
        if (task.getStatus()) {console.log(task.getTitle() + ": " + task.getDesc);}
    } 
}

function listPendingTasks(): void {
    console.log("Ще не виконані:");
    for (let task of tasks) {
        if (task.getStatus()) {console.log(task.getTitle() + ": " + task.getDesc);}
    } 
}

addTask("Природа то є життя", "Полити квіти");
addTask("За 40 гривень...", "Купити нові штани");
addTask("Робота не вовк", "Виконати технічне завдання по роботі");

listTasks();

removeTask(1);
markTaskAsCompleted(0);

listTasks();

listCompletedTasks();

listPendingTasks();