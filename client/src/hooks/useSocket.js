import { useEffect } from 'react'
import {useSocket as useSocketConnection} from '../context/SocketContext'

const useSocketEvent = (eventName, callback) => {
    const socket = useSocketConnection()

    useEffect(() => {
        if(!socket) return

        socket.on(eventName, callback)

        return () => {
            socket.off(eventName, callback)
        }
    }, [socket, eventName, callback])
}

export default useSocketEvent