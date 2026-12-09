import Link from "next/link";
import { Check, CheckCheck, ClipboardList, ListFilter, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const tasks = [
  { id: "one", title: "Organizar las tareas de la semana", note: "Un buen comienzo para enfocarte en lo importante.", complete: false },
  { id: "two", title: "Revisar los pendientes del proyecto", note: "Identifica qué necesita tu atención.", complete: false },
  { id: "three", title: "Preparar los próximos pasos", note: "Divide el trabajo en acciones pequeñas.", complete: false },
  { id: "four", title: "Crear tu espacio de trabajo", note: "Todo listo para empezar.", complete: true },
];

function Brand() {
  return <Link className="brand" href="/" aria-label="Punto, inicio"><span className="brand-mark"><Check size={18} strokeWidth={3} /></span><span>punto<span className="brand-dot">.</span></span></Link>;
}

function TaskRow({ task }: { task: (typeof tasks)[number] }) {
  return <li className="task-row"><Checkbox id={task.id} checked={task.complete} disabled aria-label={`${task.complete ? "Completada" : "Pendiente"}: ${task.title}`} className="task-checkbox" /><div className="task-copy"><span className={task.complete ? "task-title task-done" : "task-title"}>{task.title}</span><span className="task-note">{task.note}</span></div><span className={task.complete ? "status status-done" : "status"}><span className="status-dot" />{task.complete ? "Completada" : "Pendiente"}</span></li>;
}

export default function Home() {
  return <div className="app-shell">
    <header className="topbar"><div className="topbar-inner"><Brand /><div className="topbar-right"><span className="workspace-label"><span /> Mi espacio de trabajo</span><span className="avatar" aria-label="Espacio personal">M</span></div></div></header>
    <main className="workspace"><div className="breadcrumb"><span>Mi espacio</span><span aria-hidden="true">/</span><strong>Mis tareas</strong></div>
      <section className="intro" aria-labelledby="page-title"><div><div className="intro-kicker"><Sparkles size={15} /> Un poco más de claridad</div><h1 id="page-title">Haz espacio para<br /><span>lo importante.</span></h1><p>Organiza tus pendientes, sigue tu progreso y avanza a tu propio ritmo.</p></div><div className="intro-side"><span className="intro-side-icon"><ClipboardList size={22} /></span><strong>Un paso a la vez</strong><p>Las grandes cosas empiezan con una tarea pequeña.</p></div></section>
      <section className="tasks-section" aria-labelledby="tasks-title"><div className="section-heading"><div><span className="section-overline">Tu espacio de trabajo</span><h2 id="tasks-title">Mis tareas <span>4</span></h2><p>Todo lo que necesitas, en un solo lugar.</p></div><span className="demo-badge">Vista de ejemplo</span></div>
        <div className="task-panel"><div className="add-task"><div className="add-icon"><Plus size={19} /></div><div className="add-placeholder"><span>¿Qué tienes en mente?</span><small>Agrega una tarea para comenzar</small></div><Button disabled className="add-button"><Plus /> Nueva tarea</Button></div>
          <div className="toolbar"><div className="toolbar-left"><span className="selected-filter">Todas <span>4</span></span><span className="toolbar-count">3 pendientes · 1 completada</span></div><DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" className="sort-button"><ListFilter /> Ordenar</Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem disabled>Más recientes</DropdownMenuItem><DropdownMenuItem disabled>Más antiguas</DropdownMenuItem></DropdownMenuContent></DropdownMenu></div>
          <ul className="task-list">{tasks.map((task) => <TaskRow key={task.id} task={task} />)}</ul><div className="panel-footer"><span><CheckCheck size={16} /> Cada paso cuenta</span><Button variant="ghost" disabled>Limpiar completadas</Button></div></div>
        <p className="demo-note">Estas tareas son de ejemplo. Las acciones se conectarán más adelante.</p></section>
    </main><footer className="page-footer"><span>punto<span className="brand-dot">.</span></span><span>Menos ruido. Más enfoque.</span></footer>
  </div>;
}

