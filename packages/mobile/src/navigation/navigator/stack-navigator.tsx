import {DrawerNavigator} from './drawer.navigator';
import {NavigationRoutes} from '../navigation.routes';
import {FindJobScreen} from '../../module/job/job.component';
import {SignIn} from '../../module/sign-in/sign-in.component';
import {SignUp} from '../../module/sign-up/sign-up.component';
import {Loader} from '../../ui-component/loader/loader.componenr';
import {WalletScreen} from '../../module/finance/finance.component';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {CommunityScreen} from '../../module/community/community.component';
import {ThemeProvider} from '../../ui-component/theme-context.tsx/theme-context';
import {FirstSelect} from '../../module/selections/first-select/first-select.component';
import {memoComponent} from '../../ui-component/memo-component/memo-component.component';
import {SkillsSelect} from '../../module/selections/second-select/skills-select.component';
import {GenderSelect} from '../../module/selections/third-select/gender-select.component';
import {WorkHoursSelect} from '../../module/selections/four-select/work-hour-select.component';
import {GoalsScreen} from '../../module/goals/goal.component';
import {ProfileScreen} from '../../module/profile/profile.component';
import {SettingsScreen} from '../../module/settings/setting.component';
import {BottomTabs} from '../../module/bottom-tabs/bottom-tabs';
import React from 'react';

export const StackNavigator = memoComponent('StackNavigation', () => {
  const {Navigator, Screen} = createNativeStackNavigator<NavigationRoutes>();

  return (
    <ThemeProvider>
      <Navigator
        initialRouteName="DrawerNavigator"
        screenOptions={{
          headerShown: false,
          contentStyle: {backgroundColor: 'transparent'},
        }}>
        {/* Auth */}
        <Screen name="SignIn" component={SignIn} />
        <Screen name="SignUp" component={SignUp} />
        <Screen name="Loader" component={Loader} />
        <Screen name="FirstSelect" component={FirstSelect} />
        <Screen name="SkillsSelect" component={SkillsSelect} />
        <Screen name="GenderSelect" component={GenderSelect} />
        <Screen name="WorkHoursSelect" component={WorkHoursSelect} />

        {/* App */}
        <Screen name="BottomTabs" component={BottomTabs} />
        <Screen name="GoalsScreen" component={GoalsScreen} />
        <Screen name="WalletScreen" component={WalletScreen} />
        <Screen name="FindJobScreen" component={FindJobScreen} />
        <Screen name="ProfileScreen" component={ProfileScreen} />
        <Screen name="SettingsScreen" component={SettingsScreen} />
        <Screen name="CommunityScreen" component={CommunityScreen} />
        <Screen name="DrawerNavigator" component={DrawerNavigator} />
      </Navigator>
    </ThemeProvider>
  );
});
