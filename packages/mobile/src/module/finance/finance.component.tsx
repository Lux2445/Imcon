import React from 'react';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useStyle} from './finance.styles.module';
import {Icon} from '../../ui-component/icon/icon.component';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {useNavigation} from '@react-navigation/native';

type DrawerNav = DrawerNavigationProp<any>;

export function WalletScreen() {
  const styles = useStyle();
  const navigation = useNavigation<DrawerNav>();

  return (
    <LinearGradient
      colors={['#0E0B1E', '#140F2D', '#1B123A']}
      style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.topBarWrapper}>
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
            <Text style={styles.title}>Мой кошелек ✳</Text>
            <Text style={styles.subtitle}>
              Отслеживайте свой путь к богатству
            </Text>
          </View>
        </View>

        {/* Balance */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>Общий баланс</Text>
            <View style={styles.walletIcon} />
          </View>

          <Text style={styles.balanceValue}>$12,450.00</Text>

          <View style={styles.balanceStats}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Доход</Text>
              <Text style={styles.statIncome}>$4,250</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Расход</Text>
              <Text style={styles.statExpense}>$1,840</Text>
            </View>
          </View>
        </View>

        {/* Expenses */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Расходы</Text>
          <TouchableOpacity>
            <Text style={styles.link}>Смотреть отчет</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.expensesCard}>
          <View style={styles.chartPlaceholder} />

          <View style={styles.expenseList}>
            <ExpenseItem color="#FF7AB8" label="Еда" value="$400" />
            <ExpenseItem color="#4E8CFF" label="Транспорт" value="$300" />
            <ExpenseItem color="#9D7BFF" label="Покупки" value="$300" />
            <ExpenseItem color="#3EF0B5" label="Развл." value="$200" />
          </View>
        </View>

        {/* Goals */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Цели накоплений</Text>
          <TouchableOpacity style={styles.plusButton}>
            <Text style={styles.plusText}>+</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <GoalCard
            title="Новый ноутбук"
            current="$1200"
            total="$2000"
            progress={0.6}
          />
          <GoalCard
            title="Летняя поездка"
            current="$450"
            total="$1000"
            progress={0.45}
          />
        </ScrollView>

        {/* Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerIcon} />
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>Челлендж без трат</Text>
            <Text style={styles.bannerSubtitle}>
              Сэкономьте $50 на этой неделе, отказавшись от кофе
            </Text>
          </View>
          <TouchableOpacity style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>Участвовать</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

function ExpenseItem(props: {color: string; label: string; value: string}) {
  const styles = useStyle();

  return (
    <View style={styles.expenseItem}>
      <View style={[styles.dot, {backgroundColor: props.color}]} />
      <Text style={styles.expenseLabel}>{props.label}</Text>
      <Text style={styles.expenseValue}>{props.value}</Text>
    </View>
  );
}

function GoalCard(props: {
  title: string;
  current: string;
  total: string;
  progress: number;
}) {
  const styles = useStyle();

  return (
    <View style={styles.goalCard}>
      <Text style={styles.goalTitle}>{props.title}</Text>
      <Text style={styles.goalAmount}>
        {props.current} / {props.total}
      </Text>

      <View style={styles.progressBar}>
        <View
          style={[styles.progressFill, {width: `${props.progress * 100}%`}]}
        />
      </View>

      <Text style={styles.progressText}>
        {Math.round(props.progress * 100)}%
      </Text>
    </View>
  );
}
