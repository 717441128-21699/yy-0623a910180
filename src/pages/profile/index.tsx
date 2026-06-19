import React, { useMemo } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useApp } from '@/store';

const MENUS_EDITOR = [
  { icon: '📋', label: '我创建的任务', bg: 'rgba(107, 92, 224, 0.1)', color: '#6B5CE0' },
  { icon: '✅', label: '已验收作品', bg: 'rgba(0, 180, 42, 0.1)', color: '#00B42A' },
  { icon: '👥', label: '合作团队管理', bg: 'rgba(22, 93, 255, 0.1)', color: '#165DFF' }
];

const MENUS_OUTSOURCER = [
  { icon: '📝', label: '我接的任务', bg: 'rgba(107, 92, 224, 0.1)', color: '#6B5CE0' },
  { icon: '🔧', label: '返修任务', bg: 'rgba(245, 63, 63, 0.1)', color: '#F53F3F' },
  { icon: '⭐', label: '我的评分', bg: 'rgba(255, 125, 0, 0.1)', color: '#FF7D00' }
];

const MENUS_COMMON = [
  { icon: '⚙️', label: '设置', bg: 'rgba(134, 144, 156, 0.1)', color: '#86909C' },
  { icon: '❓', label: '帮助与反馈', bg: 'rgba(134, 144, 156, 0.1)', color: '#86909C' },
  { icon: 'ℹ️', label: '关于', bg: 'rgba(134, 144, 156, 0.1)', color: '#86909C' }
];

const ProfilePage: React.FC = () => {
  const { currentUser, works, toggleRole } = useApp();

  const stats = useMemo(() => {
    if (currentUser.role === 'editor') {
      return {
        total: works.length,
        completed: works.filter(w => w.status === 'completed').length,
        reviewing: works.filter(w => w.status === 'reviewing' || w.status === 'submitted').length
      };
    }
    return {
      total: works.filter(w => w.outsourcer?.id === currentUser.id).length,
      completed: works.filter(w => w.outsourcer?.id === currentUser.id && w.status === 'completed').length,
      reviewing: works.filter(w => w.outsourcer?.id === currentUser.id && (w.status === 'reviewing' || w.status === 'submitted')).length
    };
  }, [works, currentUser]);

  const roleMenus = currentUser.role === 'editor' ? MENUS_EDITOR : MENUS_OUTSOURCER;

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.profileHeader}>
        <View className={styles.userRow} onClick={toggleRole}>
          <Image className={styles.avatar} src={currentUser.avatar} mode="aspectFill" />
          <View className={styles.userInfo}>
            <Text className={styles.userName}>{currentUser.name}</Text>
            <View className={styles.roleTag}>
              {currentUser.role === 'editor' ? '平台编辑（点击切换）' : '外包团队（点击切换）'}
            </View>
          </View>
        </View>

        <View className={styles.stats}>
          <View className={styles.stat}>
            <Text className={styles.statNum}>{stats.total}</Text>
            <Text className={styles.statLabel}>总任务</Text>
          </View>
          <View className={styles.stat}>
            <Text className={styles.statNum}>{stats.reviewing}</Text>
            <Text className={styles.statLabel}>进行中</Text>
          </View>
          <View className={styles.stat}>
            <Text className={styles.statNum}>{stats.completed}</Text>
            <Text className={styles.statLabel}>已完成</Text>
          </View>
        </View>
      </View>

      <View className={styles.menuSection}>
        <View className={styles.menuCard}>
          {roleMenus.map((menu, idx) => (
            <View
              key={idx}
              className={styles.menuItem}
              onClick={() => Taro.showToast({ title: menu.label, icon: 'none' })}
            >
              <View className={styles.menuIcon} style={{ background: menu.bg, color: menu.color }}>
                <Text>{menu.icon}</Text>
              </View>
              <Text className={styles.menuText}>{menu.label}</Text>
              <Text className={styles.menuArrow}>›</Text>
            </View>
          ))}
        </View>

        <View className={styles.menuCard}>
          {MENUS_COMMON.map((menu, idx) => (
            <View
              key={idx}
              className={styles.menuItem}
              onClick={() => Taro.showToast({ title: menu.label, icon: 'none' })}
            >
              <View className={styles.menuIcon} style={{ background: menu.bg, color: menu.color }}>
                <Text>{menu.icon}</Text>
              </View>
              <Text className={styles.menuText}>{menu.label}</Text>
              <Text className={styles.menuArrow}>›</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfilePage;
