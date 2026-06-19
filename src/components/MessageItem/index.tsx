import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import { Message } from '@/types';

interface MessageItemProps {
  message: Message;
  onClick?: () => void;
}

const typeStyles: Record<string, { bg: string; color: string; label: string }> = {
  system: { bg: 'rgba(22, 93, 255, 0.1)', color: '#165DFF', label: '系统' },
  work: { bg: 'rgba(107, 92, 224, 0.1)', color: '#6B5CE0', label: '任务' },
  repair: { bg: 'rgba(245, 63, 63, 0.1)', color: '#F53F3F', label: '返修' }
};

const MessageItem: React.FC<MessageItemProps> = ({ message, onClick }) => {
  const style = typeStyles[message.type] || typeStyles.system;

  return (
    <View className={styles.item} onClick={onClick}>
      {!message.read && <View className={styles.unreadDot} />}
      <View className={styles.header}>
        <View className={styles.typeBadge} style={{ background: style.bg, color: style.color }}>
          {style.label}
        </View>
        <Text className={styles.title}>{message.title}</Text>
      </View>
      <Text className={styles.content}>{message.content}</Text>
      <Text className={styles.time}>{message.createdAt}</Text>
    </View>
  );
};

export default MessageItem;
