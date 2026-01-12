import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import {useStyle} from './goal.styles.module';
import {Icon, IconName} from '../../ui-component/icon/icon.component';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {useNavigation} from '@react-navigation/native';

type BadgeProps = {
  title: string;
  icon: IconName;
};

type DrawerNav = DrawerNavigationProp<any>;

export function GoalsScreen() {
  const styles = useStyle();
  const navigation = useNavigation<DrawerNav>();

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation} style={styles.burger}>
          <Icon
            name="faBarsStaggered"
            size={24}
            color="#fff"
            onPress={() => navigation.openDrawer()}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.header}>
        <View>
          <View style={styles.goalLevel}>
            <Text style={styles.title}>Цели ✊</Text>
            <View style={styles.level}>
              <Icon name="faTrophy" size={14} color="#FFD54F" />
              <Text style={styles.levelText}>Ур. 12</Text>
            </View>
          </View>
          <Text style={styles.subtitle}>
            Оставайтесь сфокусированными и побеждайте
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Недельный челлендж</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Осталось 3 дня</Text>
          </View>
        </View>

        <Text style={styles.cardDescription}>
          Выполните 5 микро-задач, чтобы заработать бейдж "Трудяга" и 500 XP.
        </Text>

        <Text style={styles.progressLabel}>Progress</Text>

        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>

      {/* Today plan */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>План на сегодня</Text>
        <Pressable style={styles.addBtn}>
          <Icon name="faPlus" size={16} color="#fff" />
        </Pressable>
      </View>

      <Task title="Завершить курс UI дизайна" />
      <Task title="Накопить $50 на выходные" done />
      <Task title="Откликнуться на 3 проекта" />
      <Task title="Прочитать книгу о финансах" />

      {/* Badges */}
      <Text style={styles.sectionTitle}>Последние бейджи</Text>

      <View style={styles.badges}>
        <Badge title="ПЕРВЫЕ $100" icon="faSackDollar" />
        <Badge title="РАННЯЯ ПТАШКА" icon="faSun" />
        <Badge title="ТОП РЕЙТИНГ" icon="faStar" />
      </View>
    </ScrollView>
  );
}

function Task({title, done}: {title: string; done?: boolean}) {
  const s = useStyle();

  return (
    <View style={s.task}>
      <View style={[s.checkbox, done && s.checkboxDone]}>
        {done && <Icon name="faCheck" size={12} color="#fff" />}
      </View>
      <Text style={[s.taskText, done && s.taskTextDone]}>{title}</Text>
    </View>
  );
}

function Badge({title, icon}: BadgeProps) {
  const s = useStyle();

  return (
    <View style={s.badgeCard}>
      <Icon name={icon} size={22} color="#FFD54F" />
      <Text style={s.badgeTitle}>{title}</Text>
    </View>
  );
}
