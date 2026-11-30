import React, { useState } from 'react';
import {
SafeAreaView,
ScrollView,
View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
Alert,
Linking,
Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';





const INITIAL_POSTS = [
{
id: 'p1',
user: '@selin.stil',
title: 'Kışlık Kahve Triko & Geniş Paça Pantolon',
tag: 'Kazak • %96 Eşleşme',
matches: [
{ id: 'm1', rate: '%96 Eşleşme', name: 'Kahverengi Boğazlı Triko Kazak', query: 'kahverengi bogazli triko kazak' },
{ id: 'm2', rate: '%85 Eşleşme', name: 'Ekru Düz Kesim Triko Kazak', query: 'ekru triko kazak' },
],
},
{
id: 'p2',
user: '@emre.kombini',
title: 'Siyah Deri Ceket & Günlük Sneaker',
tag: 'Ceket • %94 Eşleşme',
matches: [
{ id: 'm3', rate: '%94 Eşleşme', name: 'Siyah Biker Deri Ceket', query: 'siyah deri ceket erkek' },
{ id: 'm4', rate: '%85 Eşleşme', name: 'Mat Siyah Suni Deri Mont', query: 'siyah suni deri ceket' },
],
},
];

export default function App() {
const [loggedIn, setLoggedIn] = useState(false);
const [userEmail, setUserEmail] = useState('');
const [emailInput, setEmailInput] = useState('');
const [passwordInput, setPasswordInput] = useState('');
const [authMode, setAuthMode] = useState('login');

const [tab, setTab] = useState('kesfet'); // 'kesfet' | 'tara' | 'kayitli'
const [posts, setPosts] = useState(INITIAL_POSTS);
const [blockedUsers, setBlockedUsers] = useState([]);
const [scanResults, setScanResults] = useState([
{ id: 's1', rate: '%96 Eşleşme', name: 'Bej Oversize Triko Kazak', query: 'bej oversize triko kazak' },
{ id: 's2', rate: '%85 Eşleşme', name: 'Krem Yün Karışımlı Kazak', query: 'krem yun kazak' },
]);
const [savedItems, setSavedItems] = useState([]);
 const [selectedImage, setSelectedImage] = useState(null);
 

const handleEmailAuth = () => {
if (!emailInput.includes('@') || passwordInput.length < 6) {
Alert.alert('Eksik Bilgi', 'Geçerli bir e-posta ve en az 6 karakterli şifre gir.');
return;
}
setUserEmail(emailInput.trim());
setLoggedIn(true);
};
 const pickFromGallery = async () => {
const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
if (!permission.granted) {
Alert.alert('İzin Gerekli', 'Kıyafet taramak için galeri izni vermelisiniz.');
return;
}
const result = await ImagePicker.launchImageLibraryAsync({
mediaTypes: ['images'],
allowsEditing: true,
quality: 0.8,
});
if (!result.canceled && result.assets?.length > 0) {
setSelectedImage(result.assets[0].uri);
}
};

const takePhotoWithCamera = async () => {
const permission = await ImagePicker.requestCameraPermissionsAsync();
if (!permission.granted) {
Alert.alert('İzin Gerekli', 'Anlık ürün taramak için kamera izni vermelisiniz.');
return;
}
const result = await ImagePicker.launchCameraAsync({
allowsEditing: true,
quality: 0.8,
});
if (!result.canceled && result.assets?.length > 0) {
setSelectedImage(result.assets[0].uri);
}
};
 

const handleGoogleAuth = () => {
setUserEmail('google.hesabi@gmail.com');
setLoggedIn(true);
};

const openStore = (store, query) => {
const encoded = encodeURIComponent(query);
const url =
store === 'trendyol'
? `https://www.trendyol.com/sr?q=${encoded}`
: `https://www.amazon.com.tr/s?k=${encoded}`;
Linking.openURL(url);
};

const toggleSave = (item) => {
const exists = savedItems.some((x) => x.id === item.id);
if (exists) {
setSavedItems(savedItems.filter((x) => x.id !== item.id));
} else {
setSavedItems([item, ...savedItems]);
Alert.alert('Kaydedildi', `${item.name} kaydedilenlere eklendi.`);
}
};

const handleScanPost = (post) => {
setScanResults(post.matches);
setTab('tara');
};

const handleSimulateScan = (sourceLabel) => {
const fresh = [
{
id: `sc-${Date.now()}-1`,
rate: '%96 Eşleşme',
name: `${sourceLabel} — Zeytin Yeşili Triko Kazak`,
query: 'yesil triko kazak',
},
{
id: `sc-${Date.now()}-2`,
rate: '%85 Eşleşme',
name: 'Kum Beji Pamuklu Sweatshirt',
query: 'bej sweatshirt',
},
];
setScanResults(fresh);
};

const handleReport = (post) => {
Alert.alert('Şikayet Alındı', `${post.user} paylaşımı inceleme için bildirildi.`);
};

const handleBlock = (username) => {
setBlockedUsers([...blockedUsers, username]);
Alert.alert('Kullanıcı Engellendi', `${username} içerikleri akışından gizlendi.`);
};

if (!loggedIn) {
return (
<SafeAreaView style={styles.whiteScreen}>
<ScrollView contentContainerStyle={styles.authContainer}>
<Text style={styles.brandTitle}>PEEKFOOT</Text>
<Text style={styles.brandSub}>Gördün. Beğendin. Markasını keşfet.</Text>

<TouchableOpacity style={styles.googleBtn} onPress={handleGoogleAuth}>
<Text style={styles.googleBtnText}>Google ile Devam Et</Text>
</TouchableOpacity>

<Text style={styles.orText}>veya e-posta ile</Text>

<TextInput
style={styles.input}
placeholder="E-posta adresi"
placeholderTextColor="#888"
keyboardType="email-address"
autoCapitalize="none"
value={emailInput}
onChangeText={setEmailInput}
/>
<TextInput
style={styles.input}
placeholder="Şifre (en az 6 karakter)"
placeholderTextColor="#888"
secureTextEntry
value={passwordInput}
onChangeText={setPasswordInput}
/>

<TouchableOpacity style={styles.primaryBtn} onPress={handleEmailAuth}>
<Text style={styles.primaryBtnText}>
{authMode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
</Text>
</TouchableOpacity>

<TouchableOpacity
onPress={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
style={styles.switchAuthBtn}
>
<Text style={styles.switchAuthText}>
{authMode === 'login'
? 'Hesabın yok mu? Kayıt Ol'
: 'Zaten hesabın var mı? Giriş Yap'}
</Text>
</TouchableOpacity>

<View style={styles.subCard}>
<Text style={styles.subTitle}>Peekfoot Pro • 89,99 TL / Ay</Text>
<Text style={styles.subDesc}>
Kıyafet tarama, kombin paylaşımı ve Trendyol / Amazon arama kısayolları.
</Text>
</View>
</ScrollView>
</SafeAreaView>
);
}

const visiblePosts = posts.filter((p) => !blockedUsers.includes(p.user));

return (
<SafeAreaView style={styles.whiteScreen}>
<View style={styles.topBar}>
<Text style={styles.topBrand}>PEEKFOOT</Text>
<TouchableOpacity onPress={() => setTab('tara')}>
<Text style={styles.topAction}>+ Tara</Text>
</TouchableOpacity>
</View>

<ScrollView contentContainerStyle={styles.content}>
{tab === 'kesfet' && (
<>
<Text style={styles.sectionTitle}>Kombin Akışı</Text>
{visiblePosts.map((post) => (
<View key={post.id} style={styles.card}>
<View style={styles.cardHeader}>
<Text style={styles.userText}>{post.user}</Text>
<View style={styles.rowGap}>
<TouchableOpacity onPress={() => handleReport(post)}>
<Text style={styles.smallAction}>Şikayet</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => handleBlock(post.user)}>
<Text style={styles.smallDanger}>Engelle</Text>
</TouchableOpacity>
</View>
</View>

<View style={styles.photoBox}>
<Text style={styles.photoTag}>{post.tag}</Text>
<Text style={styles.photoTitle}>{post.title}</Text>
</View>

<TouchableOpacity
style={styles.primaryBtn}
onPress={() => handleScanPost(post)}
>
<Text style={styles.primaryBtnText}>Kıyafetleri Tarat</Text>
</TouchableOpacity>
</View>
))}
</>
)}

{tab === 'tara' && (
<>
<Text style={styles.sectionTitle}>Fotoğraf Tara</Text>
<View style={styles.rowGap}>
<TouchableOpacity
style={[styles.secondaryBtn, styles.flex1]}
onPress={() => takePhotoWithCamera()}
>
<Text style={styles.secondaryBtnText}>Kamera</Text>
</TouchableOpacity>
<TouchableOpacity
style={[styles.secondaryBtn, styles.flex1]}
onPress={() => pickFromGallery()}
>
<Text style={styles.secondaryBtnText}>Galeri</Text>
</TouchableOpacity>
 {selectedImage && (
<Image
source={{ uri: selectedImage }}
style={{ width: '100%', height: 220, borderRadius: 12, marginTop: 12 }}
resizeMode="cover"
/>
)}
 
</View>

<Text style={[styles.sectionTitle, { marginTop: 18 }]}>Eşleşme Sonuçları</Text>
{scanResults.map((item) => {
const isSaved = savedItems.some((s) => s.id === item.id);
return (
<View key={item.id} style={styles.card}>
<View style={styles.cardHeader}>
<Text style={styles.matchBadge}>{item.rate}</Text>
<TouchableOpacity onPress={() => toggleSave(item)}>
<Text style={styles.saveText}>{isSaved ? 'Kaydedildi' : 'Kaydet'}</Text>
</TouchableOpacity>
</View>
<Text style={styles.itemName}>{item.name}</Text>

<View style={[styles.rowGap, { marginTop: 10 }]}>
<TouchableOpacity
style={[styles.storeBtn, styles.flex1]}
onPress={() => openStore('trendyol', item.query)}
>
<Text style={styles.storeBtnText}>Trendyol&apos;da Bul</Text>
</TouchableOpacity>
<TouchableOpacity
style={[styles.storeBtnAlt, styles.flex1]}
onPress={() => openStore('amazon', item.query)}
>
<Text style={styles.storeBtnAltText}>Amazon&apos;da Bul</Text>
</TouchableOpacity>
</View>
</View>
);
})}
</>
)}

{tab === 'kayitli' && (
<>
<Text style={styles.sectionTitle}>Kaydedilenler ({savedItems.length})</Text>
{savedItems.length === 0 ? (
<View style={styles.card}>
<Text style={styles.emptyText}>
Henüz kayıtlı ürün yok. Tarama sonuçlarından beğendiğini Kaydet ile buraya ekleyebilirsin.
</Text>
</View>
) : (
savedItems.map((item) => (
<View key={item.id} style={styles.card}>
<Text style={styles.matchBadge}>{item.rate}</Text>
<Text style={styles.itemName}>{item.name}</Text>
<View style={[styles.rowGap, { marginTop: 10 }]}>
<TouchableOpacity
style={[styles.storeBtn, styles.flex1]}
onPress={() => openStore('trendyol', item.query)}
>
<Text style={styles.storeBtnText}>Trendyol&apos;da Bul</Text>
</TouchableOpacity>
<TouchableOpacity
style={[styles.storeBtnAlt, styles.flex1]}
onPress={() => openStore('amazon', item.query)}
>
<Text style={styles.storeBtnAltText}>Amazon&apos;da Bul</Text>
</TouchableOpacity>
</View>
</View>
))
)}

<View style={[styles.card, { marginTop: 20 }]}>
<Text style={styles.sectionTitle}>Hesap & Abonelik</Text>
<Text style={styles.metaText}>Hesap: {userEmail}</Text>
<Text style={styles.metaText}>Plan: Aylık 89,99 TL</Text>
<TouchableOpacity
style={[styles.secondaryBtn, { marginTop: 12 }]}
onPress={() => setLoggedIn(false)}
>
<Text style={styles.secondaryBtnText}>Çıkış Yap</Text>
</TouchableOpacity>
</View>
</>
)}
</ScrollView>

<View style={styles.bottomNav}>
<TouchableOpacity style={styles.navItem} onPress={() => setTab('kesfet')}>
<Text style={tab === 'kesfet' ? styles.navActive : styles.navText}>Keşfet</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.navItem} onPress={() => setTab('tara')}>
<Text style={tab === 'tara' ? styles.navActive : styles.navText}>Tara</Text>
</TouchableOpacity>
<TouchableOpacity style={styles.navItem} onPress={() => setTab('kayitli')}>
<Text style={tab === 'kayitli' ? styles.navActive : styles.navText}>Kaydedilenler</Text>
</TouchableOpacity>
</View>
</SafeAreaView>
);
}

const styles = StyleSheet.create({
whiteScreen: { flex: 1, backgroundColor: '#FFFFFF' },
authContainer: { padding: 24, justifyContent: 'center', flexGrow: 1 },
brandTitle: { fontSize: 30, fontWeight: '800', color: '#111111', letterSpacing: 1 },
brandSub: { fontSize: 14, color: '#666666', marginTop: 4, marginBottom: 24 },
googleBtn: {
borderWidth: 1,
borderColor: '#111111',
borderRadius: 10,
padding: 14,
alignItems: 'center',
backgroundColor: '#FFFFFF',
},
googleBtnText: { fontSize: 15, fontWeight: '700', color: '#111111' },
orText: { textAlign: 'center', color: '#888888', marginVertical: 14, fontSize: 13 },
input: {
borderWidth: 1,
borderColor: '#E0E0E0',
borderRadius: 10,
padding: 13,
marginBottom: 10,
fontSize: 15,
color: '#111111',
backgroundColor: '#FAFAFA',
},
primaryBtn: {
backgroundColor: '#111111',
borderRadius: 10,
padding: 14,
alignItems: 'center',
},
primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
switchAuthBtn: { marginTop: 12, alignItems: 'center' },
switchAuthText: { color: '#444444', fontSize: 13 },
subCard: {
marginTop: 24,
padding: 14,
borderRadius: 12,
backgroundColor: '#F5F5F5',
borderWidth: 1,
borderColor: '#E6E6E6',
},
subTitle: { fontSize: 14, fontWeight: '700', color: '#111111' },
subDesc: { fontSize: 12, color: '#555555', marginTop: 4 },
topBar: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
paddingHorizontal: 18,
paddingVertical: 14,
borderBottomWidth: 1,
borderBottomColor: '#EEEEEE',
},
topBrand: { fontSize: 18, fontWeight: '800', color: '#111111' },
topAction: { fontSize: 14, fontWeight: '700', color: '#111111' },
content: { padding: 16, paddingBottom: 32 },
sectionTitle: { fontSize: 17, fontWeight: '700', color: '#111111', marginBottom: 10 },
card: {
borderWidth: 1,
borderColor: '#EBEBEB',
borderRadius: 14,
padding: 14,
marginBottom: 14,
backgroundColor: '#FFFFFF',
},
cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
userText: { fontSize: 13, fontWeight: '700', color: '#222222' },
rowGap: { flexDirection: 'row', gap: 10 },
smallAction: { fontSize: 12, color: '#666666' },
smallDanger: { fontSize: 12, color: '#B91C1C', fontWeight: '600' },
photoBox: {
backgroundColor: '#F3F4F6',
borderRadius: 10,
padding: 20,
marginVertical: 12,
},
photoTag: { fontSize: 12, fontWeight: '700', color: '#374151', marginBottom: 4 },
photoTitle: { fontSize: 16, fontWeight: '700', color: '#111111' },
matchBadge: { fontSize: 13, fontWeight: '800', color: '#111111' },
saveText: { fontSize: 13, fontWeight: '700', color: '#2563EB' },
itemName: { fontSize: 15, fontWeight: '600', color: '#111111', marginTop: 6 },
storeBtn: {
backgroundColor: '#111111',
padding: 11,
borderRadius: 8,
alignItems: 'center',
},
storeBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
storeBtnAlt: {
borderWidth: 1,
borderColor: '#111111',
padding: 11,
borderRadius: 8,
alignItems: 'center',
},
storeBtnAltText: { color: '#111111', fontSize: 13, fontWeight: '700' },
secondaryBtn: {
borderWidth: 1,
borderColor: '#D1D5DB',
borderRadius: 10,
padding: 12,
alignItems: 'center',
backgroundColor: '#FAFAFA',
},
secondaryBtnText: { color: '#111111', fontSize: 14, fontWeight: '600' },
flex1: { flex: 1 },
emptyText: { fontSize: 14, color: '#555555', lineHeight: 20 },
metaText: { fontSize: 13, color: '#444444', marginTop: 4 },
bottomNav: {
flexDirection: 'row',
borderTopWidth: 1,
borderTopColor: '#EEEEEE',
backgroundColor: '#FFFFFF',
paddingVertical: 10,
},
navItem: { flex: 1, alignItems: 'center' },
navText: { fontSize: 13, color: '#777777' },
navActive: { fontSize: 13, fontWeight: '800', color: '#111111' },
});
 
