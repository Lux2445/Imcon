import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {launchImageLibrary} from 'react-native-image-picker';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {Icon} from '../../ui-component/icon/icon.component';
import {useStyle} from './profile.styles.module';

type DrawerNav = DrawerNavigationProp<any>;

export function ProfileScreen() {
  const styles = useStyle();
  const navigation = useNavigation<DrawerNav>();

  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const [profile, setProfile] = useState({
    avatar: 'https://i.pravatar.cc/300',
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    gender: 'Мужской',
    dateOfBirth: '15 марта 1990',
    studyPlace: 'MIT',
    workSchedule: 'Пн–Пт · 10:00–18:00',
    skills: ['React Native', 'UI/UX', 'JavaScript'],
    rating: 4.8,
    xp: 1250,
    level: 12,
  });

  /* ================= ANIMATION ================= */

  const editAnim = useSharedValue(0);

  useEffect(() => {
    editAnim.value = withTiming(isEditing ? 1 : 0, {duration: 300});
  }, [isEditing]);

  const editStyle = useAnimatedStyle(() => ({
    opacity: editAnim.value,
    transform: [{scale: 0.96 + editAnim.value * 0.04}],
  }));

  /* ================= AVATAR PICKER ================= */

  const pickAvatar = async () => {
    const result = await launchImageLibrary({mediaType: 'photo', quality: 0.8});
    if (result.assets?.[0]?.uri) {
      setProfile(p => ({...p, avatar: result.assets![0].uri!}));
    }
  };

  return (
    <LinearGradient
      colors={['#0E0B1E', '#140F2D', '#1B123A']}
      style={styles.root}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Icon name="faBarsStaggered" size={22} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsEditing(p => !p)}>
          <Text style={styles.editBtn}>{isEditing ? '💾 Save' : '✎ Edit'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* AVATAR */}
        <View style={styles.avatarBlock}>
          <TouchableOpacity onPress={isEditing ? pickAvatar : undefined}>
            <View style={styles.avatarWrapper}>
              <Image source={{uri: profile.avatar}} style={styles.avatar} />
              {isEditing && (
                <View style={styles.editAvatarBadge}>
                  <Text>✎</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>

          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.username}>
            Level {profile.level} · ⭐ {profile.rating}
          </Text>
        </View>

        {/* STATS */}
        <View style={styles.stats}>
          <Stat title="RATING" value={profile.rating} />
          <Stat title="XP" value={profile.xp} />
          <Stat title="FOLLOWERS" value="1,250" />
          <Stat title="BADGES" value="48" />
        </View>

        {/* INFO */}
        <Animated.View style={editStyle}>
          <Text style={styles.sectionTitle}>Личная информация</Text>
          <View style={styles.infoCard}>
            <EditableField
              label="Имя"
              value={profile.name}
              editable={isEditing}
              onChange={v => setProfile(p => ({...p, name: v}))}
            />
            <EditableField
              label="Email"
              value={profile.email}
              editable={isEditing}
              onChange={v => setProfile(p => ({...p, email: v}))}
            />
            <EditableField
              label="Место учебы"
              value={profile.studyPlace}
              editable={isEditing}
              onChange={v => setProfile(p => ({...p, studyPlace: v}))}
            />
            <EditableField
              label="График работы"
              value={profile.workSchedule}
              editable={isEditing}
              onChange={v => setProfile(p => ({...p, workSchedule: v}))}
            />
          </View>

          {/* SKILLS */}
          <Text style={styles.sectionTitle}>Навыки</Text>
          <View style={styles.infoCard}>
            <View style={styles.skillsWrap}>
              {profile.skills.map((skill, index) => (
                <TouchableOpacity
                  key={index}
                  disabled={!isEditing}
                  onPress={() =>
                    setProfile(p => ({
                      ...p,
                      skills: p.skills.filter((_, i) => i !== index),
                    }))
                  }>
                  <View style={styles.skillTag}>
                    <Text>{skill}</Text>
                    {isEditing && <Text style={styles.remove}> ×</Text>}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {isEditing && (
              <View style={styles.addSkill}>
                <TextInput
                  value={newSkill}
                  onChangeText={setNewSkill}
                  placeholder="Добавить навык"
                  placeholderTextColor="#999"
                  style={styles.input}
                />
                <TouchableOpacity
                  onPress={() => {
                    if (!newSkill.trim()) return;
                    setProfile(p => ({
                      ...p,
                      skills: [...p.skills, newSkill],
                    }));
                    setNewSkill('');
                  }}>
                  <Text style={styles.addBtn}>＋</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </Animated.View>

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logout}>
          <Text style={styles.logoutText}>⎋ Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

/* ================= COMPONENTS ================= */

function Stat({title, value}: {title: string; value: any}) {
  const styles = useStyle();
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{title}</Text>
    </View>
  );
}

function EditableField({
  label,
  value,
  onChange,
  editable,
}: {
  label: string;
  value: string;
  editable: boolean;
  onChange: (v: string) => void;
}) {
  const styles = useStyle();
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      {editable ? (
        <TextInput value={value} onChangeText={onChange} style={styles.input} />
      ) : (
        <Text style={styles.infoValue}>{value}</Text>
      )}
    </View>
  );
}
