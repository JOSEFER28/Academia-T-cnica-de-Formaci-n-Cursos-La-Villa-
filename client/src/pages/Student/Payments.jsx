import useAuthStore from '../../store/useAuthStore'
import { useGetPaymentsByUser, useCreatePayment } from '../../hooks/usePayment'
import { useGetCourses } from '../../hooks/useCourse'
import { useState } from 'react'


const Payments = () => {
    const { user } = useAuthStore()
    const { data: payments } = useGetPaymentsByUser(user?.id)
    const { data: courses } = useGetCourses()
    const { mutate: createPayment} = useCreatePayment()

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [newPayment, setNewPayment] = useState({
        concepto: '',
        curso_id: '',
        monto: '',
        referencia: ''
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setNewPayment(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmitPayment =  (e) => {
        e.preventDefault()

        createPayment({...newPayment, estado: 'pendiente', id_estudiante: user.id, metodo: 'pago movil', moneda: "BS"})



        setIsModalOpen(false)
        
        
        
    }


  

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'pendiente':
                return 'bg-yellow-100 text-yellow-800'
            case 'completado':
                return 'bg-green-100 text-green-800'
            case 'rechazado':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-indigo-700">Mis Pagos</h1>
                <p className="text-gray-600 mt-2">Historial de tus transacciones en la plataforma</p>
            </div>

            {/* Resumen */}
            <div className="bg-white rounded-lg shadow p-6 mb-8">
                <div className="flex flex-wrap justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <h2 className="text-xl font-semibold text-gray-800">Resumen de pagos</h2>
                        <p className="text-gray-600">{payments?.length || 0} transacciones registradas</p>
                    </div>
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md transition-colors duration-300"
                      onClick={() => setIsModalOpen(true)}>
                        Realizar nuevo pago
                    </button>
                </div>
            </div>

            {/* Modal para nuevo pago */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-bold text-gray-800">Registrar nuevo pago</h3>
                                <button 
                                    onClick={() => setIsModalOpen(false)}
                                    className="text-gray-500 hover:text-gray-700"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <form onSubmit={handleSubmitPayment}>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Concepto</label>
                                        <input
                                            type="text"
                                            name="concepto"
                                            value={newPayment.concepto}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                    </div>

                                   

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Método de pago</label>
                                        <select
                                            name="curso_id"
                                            value={newPayment.curso_id}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                        required>
                                            <option value="">Selecciona un curso</option>
                                            {courses?.map(c => (
                                                <option value={c.id} key={c.id}>{c.nombre}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Monto (BS)</label>
                                        <input
                                            type="number"
                                            name="monto"
                                            value={newPayment.monto}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                            min="1"
                                            step="0.01"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Número de referencia</label>
                                        <input
                                            type="text"
                                            name="referencia"
                                            value={newPayment.referencia}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mt-6 flex justify-end space-x-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Registrar pago
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}


            {/* Lista de pagos */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                {/* Encabezados de tabla */}
                <div className="hidden md:grid grid-cols-12 bg-gray-100 p-4 font-semibold text-gray-700">
                    <div className="col-span-2">Fecha</div>
                    <div className="col-span-3">Concepto</div>
                    <div className="col-span-2">Método</div>
                    <div className="col-span-2">Monto</div>
                    <div className="col-span-2">Referencia</div>
                    <div className="col-span-1">Estado</div>
                </div>

                {payments?.length > 0 ? (
                    payments.map((payment) => (
                        <div key={payment.id} className="grid grid-cols-1 md:grid-cols-12 p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150">
                            {/* Fecha */}
                            <div className="col-span-2 mb-2 md:mb-0">
                                <div className="md:hidden text-xs font-semibold text-gray-500">Fecha</div>
                                <div>{payment.fecha.split('T')[0]}</div>
                            </div>

                            {/* Concepto */}
                            <div className="col-span-3 mb-2 md:mb-0">
                                <div className="md:hidden text-xs font-semibold text-gray-500">Concepto</div>
                                <div className="font-medium">
                                    {payment.concepto || `Pago por curso ...`}
                                </div>
                            </div>

                            {/* Método */}
                            <div className="col-span-2 mb-2 md:mb-0">
                                <div className="md:hidden text-xs font-semibold text-gray-500">Método</div>
                                <div className="flex items-center">
                                    {payment.metodo === 'pago movil' ? (
                                        <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                        </svg>
                                    )}
                                    {payment.metodo}
                                </div>
                            </div>

                            {/* Monto */}
                            <div className="col-span-2 mb-2 md:mb-0">
                                <div className="md:hidden text-xs font-semibold text-gray-500">Monto</div>
                                <div className="font-semibold">
                                    {payment.moneda} {payment.monto.toLocaleString()}
                                </div>
                            </div>

                            {/* Referencia */}
                            <div className="col-span-2 mb-2 md:mb-0">
                                <div className="md:hidden text-xs font-semibold text-gray-500">Referencia</div>
                                <div className="font-mono text-sm">{payment.referencia}</div>
                            </div>

                            {/* Estado */}
                            <div className="col-span-1">
                                <div className="md:hidden text-xs font-semibold text-gray-500">Estado</div>
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(payment.estado)}`}>
                                    {payment.estado}
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="p-8 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3 className="mt-2 text-lg font-medium text-gray-900">No hay pagos registrados</h3>
                        <p className="mt-1 text-gray-500">No se encontraron transacciones en tu historial.</p>
                        <div className="mt-6">
                            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                              onClick={() => setIsModalOpen(true)}>
                                Realizar primer pago
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Leyenda de estados */}
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                    <span className="inline-block w-3 h-3 rounded-full bg-yellow-500 mr-2"></span>
                    Pendiente
                </div>
                <div className="flex items-center">
                    <span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                    Aprobado
                </div>
                <div className="flex items-center">
                    <span className="inline-block w-3 h-3 rounded-full bg-red-500 mr-2"></span>
                    Rechazado
                </div>
            </div>
        </div>
    )
}

export default Payments