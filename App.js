import React from 'react';
import { SectionList,StyleSheet, Image,Text,TouchableOpacity,View, ToastAndroid, StatusBar} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const datasource = [
    {
        data:[
            {name: 'Oddish', cardnumber:'43', pic: require("./img/Grass_1.png")},
            {name: 'Paras', cardnumber:'46', pic: require("./img/Grass_2.png")},
        ],
        title:"Grass",
        icon:"leaf",
        txtcolor:"black",
        bgcolor:"lightgreen",
    },

    {
        data:[
            {name: 'Poliwag', cardnumber:'60', pic: require("./img/Water_1.png")},
            {name: 'Seel', cardnumber:'86', pic: require("./img/Water_2.png")},
        ],
        title:"Water",
        icon:"droplet",
        txtcolor:"black",
        bgcolor:"skyblue",
    },

    {
        data:[
            {name: 'Jigglypuff', cardnumber:'39', pic: require("./img/Colourless_1.png")},
            {name: 'Meowth', cardnumber:'52', pic: require("./img/Colourless_2.png")},
        ],
        title:"Colorless",
        icon:"star",
        txtcolor:"white",
        bgcolor:"gray",
    },
    {
        data:[
            {name: 'Ponyta', cardnumber:'77', pic: require("./img/Fire_1.png")},
            {name: 'Rapidash', cardnumber:'78', pic: require("./img/Fire_2.png")},
        ],
        title:"Fire",
        icon:"fire",
        txtcolor:"white",
        bgcolor:"red",
    },

];


const styles = StyleSheet.create({
    // Pokémon Name Text
    textStyle: {
        flex: 1,
        fontSize: 18,
        marginLeft: 10,
        fontWeight: 'bold',
        color: "#333",
        textAlign: 'left',
    },
    opacityStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF9C4',
        marginHorizontal: 12,
        marginVertical: 6,
        padding: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FFD700',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    headerText: {
        fontSize: 22,
        marginVertical: 8,
        paddingVertical: 8,
        paddingHorizontal: 12,
        textAlign: 'center',
        fontWeight: 'bold',
        borderRadius: 8,
        color: 'white',
        marginHorizontal: 10,
    },
    image: {
        width: 140,
        height: 210,
        borderRadius: 10,
        marginLeft: 10,
    },
    appTitle: {
        fontSize: 28,
        textAlign: 'center',
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 10,
        color: "#fff",
        backgroundColor: "#4CAF50",
        paddingVertical: 12,
        borderRadius: 12,
        marginHorizontal: 12,
    },
    footerText: {
        textAlign: 'center',
        padding: 12,
        fontSize: 14,
        color: "#555",
    },
    addButton: {
        backgroundColor: 'turquoise',
        paddingVertical: 12,
        marginHorizontal: 12,
        marginBottom: 10,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 4,
    },

    addButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

const handler = () => {
    ToastAndroid.show('A pikachu appeared nearby !', ToastAndroid.SHORT);
}

const renderItem = ({ item }) => {
    return (
        <TouchableOpacity style={styles.opacityStyle} onPress={handler}>
            <View style={{ margin: 10, flexDirection: 'row', alignItems: 'center' }}>

                <View style={{ flex: 1, flexDirection: "column" }}>
                    <Text style={styles.textStyle}>{item.name}</Text>
                    <Text style={{fontSize: 16, color: "#555", marginLeft: 10, fontWeight: "500"}}>Card #{item.cardnumber}</Text>
                </View>

                <Image source={item.pic} style={styles.image} />
            </View>
        </TouchableOpacity>
    );
};

const sectionHeader = ({ section: { title, bgcolor, txtcolor, icon} }) => {
    return (

        <Text style={[styles.headerText, { backgroundColor: bgcolor, color: txtcolor }]}>
            <FontAwesome6 name={icon} size={20} color="#FFFFFF" /> {title}
        </Text>
    );
};


const App = () => {
    return (
        <View>
            <Text style={{fontSize: 30, textAlign: 'center', marginTop: 32, fontFamily: 'serif'}}> POKEMON CARDS </Text>

            <TouchableOpacity style={styles.addButton}>
                <Text style={styles.addButtonText}>Add Pokemon</Text>
            </TouchableOpacity>

            <SectionList
                sections={datasource}
                renderItem={renderItem}
                renderSectionHeader={sectionHeader}
            />
            <Text> Images from Pokemon.com </Text>
        </View>
    );
};

export default App;

