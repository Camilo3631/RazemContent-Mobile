import  io  from 'socket.io-client';
import type { Socket } from 'socket.io-client';

interface UseSocketReturn {
   socket: Socket;
}

const socket: Socket = io(import.meta.env.VITE_SOCKET_URL, {
  withCredentials: true,
  transports: ['polling'],
  upgrade: false,
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: Infinity,
});

socket.on('connect', () => {
  console.log('🟢 Socket connectado:', socket.id);
});

socket.on('disconnect', (reason: string) => {
  console.log('🔴 Socket desconectado:', reason);
});

socket.on('connect_error', (error: Error) => {
  console.log('🔴 Error Socket.IO:', error.message);
});

const useSocket = (): UseSocketReturn => {
   return {
    socket
   };
};

export { useSocket };


