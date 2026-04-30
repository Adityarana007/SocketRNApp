import React from 'react';
import { createBottomTabNavigator, BottomTabBar } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet } from 'react-native';
import * as Screens from '../screens'
import imagePath from '../constants/imagePath';
import navigationStrings from './navigationStrings';
import colors from '../styles/colors';
const BottomTab = createBottomTabNavigator();

const TabRoutes = (props) => {
    return (
        <BottomTab.Navigator
            tabBar={(tabsProps) => (
                <>
                    <BottomTabBar {...tabsProps} />
                </>
            )}
            initialRouteName={navigationStrings.HOME}

            screenOptions={{
                headerShown: false,
                style: styles.customBottomtabsStyle,
                tabBarActiveTintColor: colors.theme,
                tabBarInactiveTintColor: colors.blackOpacity50,
                tabBarStyle:{backgroundColor: colors.gray},
                
                // tabBarShowLabel: false
            }}

        >
            <BottomTab.Screen
                name={navigationStrings.HOME}
                component={Screens.Home}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            focused ?
                                <Image style={styles.tabBarIcon} source={imagePath.homeActiveIcon}  />
                                : <Image style={styles.tabBarIcon} source={imagePath.homeInActiveIcon} tintColor={colors.blackOpacity50} />
                        );
                    },
                }}
            />
            <BottomTab.Screen
                name={navigationStrings.SEARCH}
                component={Screens.Search}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            focused ?
                                <Image style={styles.tabBarIcon} source={imagePath.searchActiveIcon}  />
                                : <Image style={styles.tabBarIcon} source={imagePath.searchInActiveIcon} tintColor={colors.blackOpacity50} />
                        );
                    },
                }}
            />
            <BottomTab.Screen
                name={navigationStrings.CREATE_POST}
                component={Screens.CreatePost}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            focused ?
                                <Image style={styles.tabBarIcon} source={imagePath.createActiveIcon}  />
                                : <Image style={styles.tabBarIcon} source={imagePath.createInActiveIcon} tintColor={colors.blackOpacity50} />
                        );
                    },
                }}
            />
            <BottomTab.Screen
                name={navigationStrings.NOTIFICATION}
                component={Screens.Notification}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            focused ?
                                <Image style={styles.tabBarIcon} source={imagePath.notificationActiveIcon} />
                                : <Image style={styles.tabBarIcon} source={imagePath.notificationInActiveIcon} tintColor={colors.blackOpacity50} />
                        );
                    },
                }}
            />
            <BottomTab.Screen
                name={navigationStrings.PROFILE}
                component={Screens.Profile}
                options={{
                    tabBarIcon: ({ focused }) => {
                        return (
                            focused ?
                                <Image style={styles.tabBarIcon} source={imagePath.profileActiveIcon} />
                                : <Image style={styles.tabBarIcon} source={imagePath.profileInActiveIcon} tintColor={colors.blackOpacity50} />
                        );
                    },
                }}
            />

        </BottomTab.Navigator>
    );
};

const styles = StyleSheet.create({
    customBottomtabsStyle: {
        //height: moderateScale(60)
    },
    tabBarIcon: {
        height: 20,
        width: 20,
    }

});

export default TabRoutes