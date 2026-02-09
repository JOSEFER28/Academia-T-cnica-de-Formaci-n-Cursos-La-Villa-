import { create } from 'zustand';
import { persist } from 'zustand/middleware';


const useInscripcionStore = create(
    persist(
        (set) => ({
            course: null,
            userInscripcion: null,
            setCourse: (course) => set({ course }),
            setUserInscripcion: (userInscripcion) => set({ userInscripcion }),
            reset: () => set({ course: null, userInscripcion: null }),
        }),
        {
            name: 'inscripcion-storage',
        }
    )
)

export default useInscripcionStore