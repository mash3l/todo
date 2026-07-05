import { useState, useEffect } from 'react';
import type { Task } from "../types/task"; // تأكد من المسار الصحيح للـ types

export function usePersistTasks() {
    const [tasks, setTasks] = useState<Task[]>(() => {
        try {
            const savedTasks = localStorage.getItem('tasks');
            return savedTasks ? JSON.parse(savedTasks) : [];
        } catch (error) {
            console.error("Error loading tasks from localStorage", error);
            return [];
        }
    });

    // 2. الحفظ التلقائي عند أي تغيير في المصفوفة
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    // بنرجعه كـ Tuple عشان TypeScript يفهم الترتيب صح
    return [tasks, setTasks] as const;
}