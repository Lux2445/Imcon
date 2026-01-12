import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, Switch} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useStyle} from './setting.styles.module';
import {Icon} from '../../ui-component/icon/icon.component';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigationProp} from '@react-navigation/drawer';

type DrawerNav = DrawerNavigationProp<any>;

export function SettingsScreen() {
  const styles = useStyle();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const navigation = useNavigation<DrawerNav>();

  return (
    <LinearGradient
      colors={['#0E0B1E', '#140F2D', '#1B123A']}
      style={styles.root}>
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

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.settingTitle}>
          <Text style={styles.title}>Настройки</Text>
          <Icon name="faGear" color="#fff" />
        </View>

        {/* ACCOUNT */}
        <Text style={styles.sectionLabel}>АККАУНТ</Text>
        <View style={styles.card}>
          <SettingsItem title="Личная информация" value="Алекс Доу" />
          <Divider />
          <SettingsItem title="Способы оплаты" value="Visa **42" />
          <Divider />
          <SettingsItem title="Безопасность и приватность" />
        </View>

        {/* SETTINGS */}
        <Text style={styles.sectionLabel}>НАСТРОЙКИ</Text>
        <View style={styles.card}>
          <SettingsItem title="Язык" value="Русский" />
          <Divider />

          <ToggleItem
            title="Push-уведомления"
            value={pushEnabled}
            onChange={setPushEnabled}
          />
          <Divider />

          <ToggleItem
            title="Темный режим"
            value={darkMode}
            onChange={setDarkMode}
          />
        </View>

        {/* SUPPORT */}
        <Text style={styles.sectionLabel}>ПОДДЕРЖКА</Text>
        <View style={styles.card}>
          <SettingsItem title="Центр помощи" />
          <Divider />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

/* ================= COMPONENTS ================= */

function SettingsItem({title, value}: {title: string; value?: string}) {
  const styles = useStyle();

  return (
    <TouchableOpacity style={styles.row}>
      <Text style={styles.rowTitle}>{title}</Text>
      <View style={styles.rowRight}>
        {value && <Text style={styles.rowValue}>{value}</Text>}
        <Text style={styles.arrow}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

function ToggleItem({
  title,
  value,
  onChange,
}: {
  title: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  const styles = useStyle();

  return (
    <View style={styles.row}>
      <Text style={styles.rowTitle}>{title}</Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{false: '#3F3F46', true: '#A855F7'}}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

function Divider() {
  const styles = useStyle();
  return <View style={styles.divider} />;
}
