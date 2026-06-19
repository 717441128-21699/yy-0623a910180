import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import classNames from 'classnames';
import styles from './index.module.scss';
import { ComicPage, PAGE_STATUS_LABELS, PROBLEM_TAG_LABELS } from '@/types';

interface PageCardProps {
  page: ComicPage;
  onClick?: () => void;
  showOriginal?: boolean;
}

const PageCard: React.FC<PageCardProps> = ({ page, onClick, showOriginal = false }) => {
  const imageUrl = showOriginal ? page.originalImage : (page.letteredImage || page.originalImage);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'approved':
        return { background: 'rgba(0, 180, 42, 0.9)', color: '#fff' };
      case 'submitted':
        return { background: 'rgba(255, 125, 0, 0.9)', color: '#fff' };
      case 'rejected':
        return { background: 'rgba(245, 63, 63, 0.9)', color: '#fff' };
      case 'repaired':
        return { background: 'rgba(22, 93, 255, 0.9)', color: '#fff' };
      default:
        return { background: 'rgba(134, 144, 156, 0.9)', color: '#fff' };
    }
  };

  return (
    <View className={styles.card} onClick={onClick}>
      <View className={styles.imageWrap}>
        <Image className={styles.image} src={imageUrl} mode="aspectFill" />
        <View className={styles.pageNumber}>第 {page.pageNumber} 页</View>
        <View className={styles.statusTag} style={getStatusStyle(page.status)}>
          {PAGE_STATUS_LABELS[page.status]}
        </View>
      </View>
      <View className={styles.info}>
        <View className={styles.markers}>
          {page.hasSceneChange && (
            <View className={classNames(styles.marker, styles.markerWarn)}>改动分镜</View>
          )}
          {page.hasUnclearableText && (
            <View className={classNames(styles.marker, styles.markerWarn)}>残留原文</View>
          )}
          {page.needsEditorConfirm && (
            <View className={classNames(styles.marker, styles.markerConfirm)}>需确认</View>
          )}
        </View>
        {page.problem && (
          <>
            <View className={styles.problemTags}>
              {page.problem.tags.map(tag => (
                <View key={tag} className={styles.problemTag}>
                  {PROBLEM_TAG_LABELS[tag]}
                </View>
              ))}
            </View>
            <Text className={styles.comment}>{page.problem.comment}</Text>
          </>
        )}
      </View>
    </View>
  );
};

export default PageCard;
