import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useStyle} from './job.styles.module';
import {Icon} from '../../ui-component/icon/icon.component';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {useNavigation} from '@react-navigation/native';

type DrawerNav = DrawerNavigationProp<any>;

export function FindJobScreen() {
  const styles = useStyle();

  const navigation = useNavigation<DrawerNav>();

  return (
    <LinearGradient
      colors={['#0b0b16', '#102033', '#3a1c5a', '#050509']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}
      style={styles.container}>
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
          <Text style={styles.title}>Найти работу 💼</Text>
          <Text style={styles.subtitle}>Возможности подобраны для вас</Text>
        </View>
      </View>

      <View style={styles.searchWrapper}>
        <TextInput
          placeholder="Поиск проектов, навыков..."
          placeholderTextColor="#8A88A8"
          style={styles.searchInput}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filters}>
        <TouchableOpacity style={[styles.filterChip, styles.filterChipActive]}>
          <Text style={styles.filterTextActive}>Все</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>Онлайн</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>Оффлайн</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>Высокая оплата</Text>
        </TouchableOpacity>
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false}>
        <JobCard
          tag="ОНЛАЙН"
          tagColor="#7C5CFF"
          price="$250"
          rating="4.8"
          title="UI дизайн для стартапа"
          chips={['Figma', 'UI/UX']}
          footerLeft="Удаленно"
          footerRight="Осталось 2 дня"
        />

        <JobCard
          tag="ОФФЛАЙН"
          tagColor="#FF9F43"
          price="$15/час"
          rating="4.5"
          title="Помощник в кофейне"
          chips={['Сервис', 'Бариста']}
          footerLeft="ул. Главная 123"
          footerRight="Завтра, 14:00"
        />

        <JobCard
          tag="ОНЛАЙН"
          tagColor="#7C5CFF"
          price="$50"
          rating="5"
          title="Перевод документов"
          chips={['Английский', 'Испанский']}
          footerLeft="Удаленно"
          footerRight="Осталось 5 дней"
        />
      </ScrollView>
    </LinearGradient>
  );
}

type CardProps = {
  tag: string;
  tagColor: string;
  price: string;
  rating: string;
  title: string;
  chips: string[];
  footerLeft: string;
  footerRight: string;
};

function JobCard(props: CardProps) {
  const styles = useStyle();

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={[styles.tag, {backgroundColor: props.tagColor}]}>
          <Text style={styles.tagText}>{props.tag}</Text>
        </View>

        <View style={styles.priceWrapper}>
          <Text style={styles.price}>{props.price}</Text>
          <Text style={styles.rating}>⭐ {props.rating}</Text>
        </View>
      </View>

      <Text style={styles.cardTitle}>{props.title}</Text>

      <View style={styles.chips}>
        {props.chips.map(chip => (
          <View key={chip} style={styles.chip}>
            <Text style={styles.chipText}>{chip}</Text>
          </View>
        ))}
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.footerText}>{props.footerLeft}</Text>
        <Text style={styles.footerTime}>{props.footerRight}</Text>
      </View>
    </View>
  );
}
