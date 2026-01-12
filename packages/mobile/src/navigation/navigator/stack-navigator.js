import { DrawerNavigator } from './drawer.navigator';
import { FindJobScreen } from '../../module/job/job.component';
import { SignIn } from '../../module/sign-in/sign-in.component';
import { SignUp } from '../../module/sign-up/sign-up.component';
import { Loader } from '../../ui-component/loader/loader.componenr';
import { WalletScreen } from '../../module/finance/finance.component';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CommunityScreen } from '../../module/community/community.component';
import { ThemeProvider } from '../../ui-component/theme-context.tsx/theme-context';
import { FirstSelect } from '../../module/selections/first-select/first-select.component';
import { memoComponent } from '../../ui-component/memo-component/memo-component.component';
import { SkillsSelect } from '../../module/selections/second-select/skills-select.component';
import { GenderSelect } from '../../module/selections/third-select/gender-select.component';
import { WorkHoursSelect } from '../../module/selections/four-select/work-hour-select.component';
import { GoalsScreen } from '../../module/goals/goal.component';
import { ProfileScreen } from '../../module/profile/profile.component';
import { SettingsScreen } from '../../module/settings/setting.component';
import { BottomTabs } from '../../module/bottom-tabs/bottom-tabs';
import React from 'react';
export const StackNavigator = memoComponent('StackNavigation', () => {
    const { Navigator, Screen } = createNativeStackNavigator();
    return (React.createElement(ThemeProvider, null,
        React.createElement(Navigator, { initialRouteName: "DrawerNavigator", screenOptions: {
                headerShown: false,
                contentStyle: { backgroundColor: 'transparent' },
            } },
            React.createElement(Screen, { name: "SignIn", component: SignIn }),
            React.createElement(Screen, { name: "SignUp", component: SignUp }),
            React.createElement(Screen, { name: "Loader", component: Loader }),
            React.createElement(Screen, { name: "FirstSelect", component: FirstSelect }),
            React.createElement(Screen, { name: "SkillsSelect", component: SkillsSelect }),
            React.createElement(Screen, { name: "GenderSelect", component: GenderSelect }),
            React.createElement(Screen, { name: "WorkHoursSelect", component: WorkHoursSelect }),
            React.createElement(Screen, { name: "BottomTabs", component: BottomTabs }),
            React.createElement(Screen, { name: "GoalsScreen", component: GoalsScreen }),
            React.createElement(Screen, { name: "WalletScreen", component: WalletScreen }),
            React.createElement(Screen, { name: "FindJobScreen", component: FindJobScreen }),
            React.createElement(Screen, { name: "ProfileScreen", component: ProfileScreen }),
            React.createElement(Screen, { name: "SettingsScreen", component: SettingsScreen }),
            React.createElement(Screen, { name: "CommunityScreen", component: CommunityScreen }),
            React.createElement(Screen, { name: "DrawerNavigator", component: DrawerNavigator }))));
});
