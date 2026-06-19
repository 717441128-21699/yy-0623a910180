import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classNames from 'classnames';
import styles from './index.module.scss';
import { Work, WORK_STATUS_LABELS, WORK_STATUS_COLORS } from '@/types';
import { getWorkProgress, getDaysRemaining, getRejectedPages } from '@/utils';

interface WorkCardProps {
  work: Work;
  onClick?: () => void;
}

const WorkCard: React.FC<WorkCardProps> = ({ work, onClick }) => {
  const progress = getWorkProgress(work.pages);
  const daysLeft = getDaysRemaining(work.deadline);
  const rejectedPages = getRejectedPages(work.pages);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/work-detail/index?id=${work.id}`
      });
    }
  };

  return (
    <View className={styles.card} onClick={handleClick}>
      <View className={styles.coverWrap}>
        <Image className={styles.cover} src={work.cover} mode="aspectFill" />
      </View>
      <View className={styles.content}>
        <View className={styles.header}>
          <View className={styles.titleWrap}>
            <Text className={styles.title}>{work.title}</Text>
            <Text className={styles.chapter}>第 {work.chapter} 话</Text>
          </View>
          <View
            className={styles.statusBadge}
            style={{
              backgroundColor: `rgba(${hexToRgb(WORK_STATUS_COLORS[work.status])}, 0.1)`,
              color: WORK_STATUS_COLORS[work.status]
            }}
          >
            {WORK_STATUS_LABELS[work.status]}
          </View>
        </View>
        <View className={styles.meta}>
          <View className={styles.metaRow}>
            <Text className={styles.metaLabel}>交付截止：</Text>
            <Text className={classNames(styles.metaValue, {
              [styles.urgent]: daysLeft <= 2
            })}>
              {work.deadline} {daysLeft > 0 && `（还剩${daysLeft}天）`}
              {daysLeft <= 0 && '（已到期）'}
            </Text>
          </View>
          {work.outsourcer && (
            <View className={styles.metaRow}>
              <Text className={styles.metaLabel}>负责团队：</Text>
              <Text className={styles.metaValue}>{work.outsourcer.name}</Text>
            </View>
          )}
          {rejectedPages.length > 0 && (
            <View className={styles.rejectedBadge}>
              {rejectedPages.length} 页需修改
            </View>
          )}
          <View>
            <View className={styles.progressBar}>
              <View className={styles.progressFill} style={{ width: `${progress}%` }} />
            </View>
            <View className={styles.progressText}>
              <Text>进度 {progress}%</Text>
              <Text>{work.pages.filter(p => p.status === 'approved' || p.status === 'submitted').length}/{work.totalPages} 页</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
  }
  return '0, 0, 0';
}

export default WorkCard;
