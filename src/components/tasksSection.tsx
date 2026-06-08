import { TasksList } from "./tasksList"
import { taskType } from "../App"
import { MouseEvent } from "react"

interface tasksSectionProps {
  tasks: taskType[]
  onClick: (e: MouseEvent, id: number) => void
  completed: boolean
}

export function TasksSection({ tasks, onClick, completed}: tasksSectionProps) {

  const name = completed ? 'Done' : 'Tasks to do';
  const newTasks = tasks.filter(task => task.completed === completed);
  const sectionClass = completed ? 'task-complited__section tasks__section' : 'tasks__section'

  return(
    <section className={sectionClass}>
      <h2 className="title__section">{`${name} - ${newTasks.length}`}</h2>
      <TasksList tasks={newTasks} onClick={onClick} />
    </section>
  )
}