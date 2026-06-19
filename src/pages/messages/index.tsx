import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classNames from 'classnames';
import styles from './index.module.scss';
import { useApp } from '@/store';
import MessageItem from '@/components/MessageItem';

const TABS = [
  { key: 'all', label: '全部' },
  { key: 'work', label: '任务' },
  { key: 'repair', label: '返修' },
  { key: 'system', label: '系统' }
];

const MessagesPage: React.FC = () => {
  const { messages, markMessageRead, setMessages } = useApp();
  const [activeTab, setActiveTab] = useState<string>('all');

  const unreadCount = useMemo(() => messages.filter(m => !m.read).length, [messages]);

  const filteredMessages = useMemo(() => {
    if (activeTab === 'all') return messages;
    return messages.filter(m => m.type === activeTab);
  }, [messages, activeTab]);

  const handleClick = (msg: any) => {
    markMessageRead(msg.id);
    if (msg.workId) {
      Taro.navigateTo({
        url: `/pages/work-detail/index?id=${msg.workId}`
      });
    }
  };

  const handleMarkAll = () => {
    setMessages(prev => prev.map(m => ({ ...m, read: true })));
  };

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <Text className={styles.title}>
          消息
          {unreadCount > 0 && (
            <Text className={styles.unreadCount}>{unreadCount}</Text>
          )}
        </Text>
        {unreadCount > 0 && (
          <Text className={styles.markAll} onClick={handleMarkAll}>全部已读</Text>
        )}
      </View>

      <View className={styles.tabs}>
        {TABS.map(tab => {
          const count = tab.key === 'all'
            ? unreadCount
            : messages.filter(m => m.type === tab.key && !m.read).length;
          return (
            <View
              key={tab.key}
              className={classNames(styles.tab, {
                [styles.tabActive]: activeTab === tab.key
              })}
              onClick={() => setActiveTab(tab.key)}
            >
              <Text>
                {tab.label}
                {count > 0 && ` (${count})`}
              </Text>
            </View>
          );
        })}
      </View>

      {filteredMessages.length > 0 ? (
        filteredMessages.map(msg => (
          <MessageItem
            key={msg.id}
            message={msg}
            onClick={() => handleClick(msg)}
          />
        ))
      ) : (
        <View style={{ textAlign: 'center', padding: '80rpx 0', color: '#86909C', fontSize: '28rpx' }}>
          暂无消息
        </View>
      )}
    </ScrollView>
  );
};

export default MessagesPage;
