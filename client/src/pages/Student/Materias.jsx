import { useGetInscripcionByStudent } from '../../hooks/useInscriciones'
import useAuthStore from "../../store/useAuthStore"
import { useGetStudent } from "../../hooks/useStudent"
import { useGetMateria } from '../../hooks/useMateria'

const Materias = () => {
    const { user } = useAuthStore();
    const { data: student, isLoading: loadingStudent } = useGetStudent(user?.id)
    const { data: studentData, isLoading: loadingData } = useGetInscripcionByStudent(student?.id)

    

   

    

}


export default Materias