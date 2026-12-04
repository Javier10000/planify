export type TaskPriority ="high" | "medium" | "low"
export type Status ="in-progress" | "pending" | "completed"
export type Task= {
    id:string,
    title:string,
    description:string,
    priority:TaskPriority,
    status:Status,
    createdAt:string,
    dueAt:string
}