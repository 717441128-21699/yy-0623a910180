import React from 'react';
import { View, Text } from '@tarojs/components';
import classNames from 'classnames';
import styles from './index.module.scss';
import { ProblemTag, PROBLEM_TAG_LABELS } from '@/types';

interface ProblemTagPickerProps {
  value: ProblemTag[];
  onChange: (tags: ProblemTag[]) => void;
}

const ALL_TAGS: ProblemTag[] = ['typo', 'overflow', 'character_name', 'clarity', 'layout', 'translation'];

const ProblemTagPicker: React.FC<ProblemTagPickerProps> = ({ value, onChange }) => {
  const toggleTag = (tag: ProblemTag) => {
    if (value.includes(tag)) {
      onChange(value.filter(t => t !== tag));
    } else {
      onChange([...value, tag]);
    }
  };

  return (
    <View className={styles.wrap}>
      {ALL_TAGS.map(tag => (
        <View
          key={tag}
          className={classNames(styles.tag, {
            [styles.tagActive]: value.includes(tag)
          })}
          onClick={() => toggleTag(tag)}
        >
          <Text>{PROBLEM_TAG_LABELS[tag]}</Text>
        </View>
      ))}
    </View>
  );
};

export default ProblemTagPicker;
