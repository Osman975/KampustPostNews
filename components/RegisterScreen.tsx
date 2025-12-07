import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import CustomInput from './CustomInput';

function RegisterScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordRepeat, setPasswordRepeat] = useState('');

    const onRegisterPress = () => {
        if (password !== passwordRepeat) {
            Alert.alert("Hata", "Şifreler uyuşmuyor!");
            return;
        }

        console.log("Kayıt başarılı! Yeni kullanıcı bilgileri:", { email, password });

    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.screen}
        >
            <View style={styles.container}>
                <Text style={styles.title}>Yeni Hesap Oluştur</Text>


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

                <CustomInput
                    placeholder="Şifre Tekrar"
                    value={passwordRepeat}
                    onChangeText={setPasswordRepeat}
                    secureTextEntry />

                <TouchableOpacity style={styles.button} onPress={onRegisterPress} activeOpacity={0.8}>
                    <Text style={styles.buttonText}>Kayıt Ol</Text>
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
});

export default RegisterScreen;