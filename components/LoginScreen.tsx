// components/LoginScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
// Navigasyon için useNavigation hook'unu import ediyoruz
import { useNavigation } from '@react-navigation/native'; 

import CustomInput from './CustomInput';

function LoginScreen() {
    // Navigasyon objesini tanımlıyoruz
    const navigation = useNavigation<any>(); 
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onLoginPress = () => {
        // "Giriş Yap" basıldığında Home ekranına yönlendir
        console.log('Giriş Yapıldı - Email:', email);
        navigation.navigate('Home'); 
    };

    const onRegisterPress = () => {
        // "Kayıt Ol" basıldığında Register ekranına yönlendir
        navigation.navigate('Register');
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.screen}
        >
            <View style={styles.container}>
                <Text style={styles.title}>Giriş Yap</Text>

                <CustomInput
                    placeholder="E-posta"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none" />

                <CustomInput
                    placeholder="Şifre"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry />

                {/* GİRİŞ YAP BUTONU (HOME SCREEN'E YÖNLENDİRİR) */}
                <TouchableOpacity style={styles.button} onPress={onLoginPress} activeOpacity={0.8}>
                    <Text style={styles.buttonText}>Giriş Yap</Text>
                </TouchableOpacity>

                {/* YENİ KAYIT OL BUTONU (REGISTER SCREEN'E YÖNLENDİRİR) */}
                <TouchableOpacity style={[styles.button, styles.registerButton]} onPress={onRegisterPress} activeOpacity={0.8}>
                    <Text style={[styles.buttonText, styles.registerButtonText]}>Kayıt Ol</Text>
                </TouchableOpacity>

            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#f5f5f5' },
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    title: { fontSize: 28, fontWeight: '700', marginBottom: 24, textAlign: 'center', color: '#222' },
    button: {
        marginTop: 18,
        backgroundColor: '#2f80ed',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 3,
    },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    // Kayıt Ol butonu için ekstra stiller
    registerButton: {
        marginTop: 10,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#2f80ed',
    },
    registerButtonText: {
        color: '#2f80ed',
    }
});

export default LoginScreen;