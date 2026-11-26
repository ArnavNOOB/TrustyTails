import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { token, user } = useAuth();
  const [socket, setSocket] = useState(null);
  const [onlineUserIds, setOnlineUserIds] = useState(new Set());
  const [unreadChatAlert, setUnreadChatAlert] = useState(0);

  useEffect(() => {
    if (!token || !user) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
      }
      return;
    }

    const socketInstance = io('/', {
      auth: { token },
      transports: ['websocket', 'polling']
    });

    socketInstance.on('connect', () => {
      console.log('Socket connected successfully:', socketInstance.id);
    });

    socketInstance.on('user_status', ({ userId, status }) => {
      setOnlineUserIds((prev) => {
        const next = new Set(prev);
        if (status === 'online') {
          next.add(userId);
        } else {
          next.delete(userId);
        }
        return next;
      });
    });

    socketInstance.on('new_message_notification', (data) => {
      setUnreadChatAlert((prev) => prev + 1);
    });

    socketInstance.on('connect_error', (err) => {
      console.warn('Socket connection warning:', err.message);
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, [token, user?._id]);

  const isUserOnline = (userId) => {
    return onlineUserIds.has(userId);
  };

  const clearChatAlert = () => {
    setUnreadChatAlert(0);
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        isUserOnline,
        unreadChatAlert,
        clearChatAlert
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  return useContext(SocketContext) || {};
};
