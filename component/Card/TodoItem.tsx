// import React, { PropsWithChildren } from 'react'
// import { View, Text, TouchableOpacity, Image,StyleSheet } from 'react-native';
// import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
// import moment from 'moment';
// import { ITodoItem } from '@/app/screen/Home/Home';
// import AntDesign from '@expo/vector-icons/AntDesign';
// import MaterialIcons from '@expo/vector-icons/MaterialIcons';



// type Iprop = PropsWithChildren<{
//     item: ITodoItem

// }>;



// const TodoItem = ({ item }: Iprop) => {
//     const  renderIcon = () => {
//         switch (item.category) {
//             case 'goal':
//                 return (
//                     <View style={[styles.iconContainer, { backgroundColor: "#F9E79F" }]}>
//                         <AntDesign name="Trophy" size={25} color="#403100" />
//                     </View>
//                 )
//             case 'notes':
//                 return (
//                     <View style={[styles.iconContainer, { backgroundColor: "#DBF3E2" }]}>
//                         <FontAwesome6 name="file-text" size={25} color="#194A66" />
//                     </View>
//                 )
//             case 'event':
//                 return (
//                     <View style={[styles.iconContainer, { backgroundColor: "#E7E2F3" }]}>
//                         <MaterialIcons name="event" size={25} color="#4A3780" />
//                     </View>
//                 )
//             default:
//                 return <FontAwesome6 name="file-text" size={25} color="#194A66" />;
//         }
//     }
//     return (
//         <View style={[styles.todoItem, { borderBottomWidth: .3 ,opacity: item.completed ? 0.5 : 1}]}>
//             <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
//                 <View style={[styles.iconContainer, { backgroundColor: "#DBECF6" }]}>
//                     {renderIcon()}
//                 </View>
//                 <View>
//                     <View style={{ flexDirection: "row", gap: 4, alignItems: "center" }}>
//                         <Text style={[styles.title]}>{item.title}</Text>

//                     </View>
//                     <View style={{ flexDirection: "row", gap: 10, marginTop: 0 }}>
//                         <Text style={[styles.time]}>{moment(item.date).format("MMMM DD, YYYY")}</Text>

//                         <Text style={[styles.time]}>{moment(item.time).format("h:mm A")}</Text>
//                     </View>
//                 </View>
//             </View>
//             { item.completed ?
//                 <View>
//                     <TouchableOpacity >
//                         <Image
//                             source={require("../../assets/images/check.png")}
//                         />
//                     </TouchableOpacity>
//                 </View>
//                 :
//                 <View>
//                     <TouchableOpacity >
//                         <Image
//                             source={require("../../assets/images/uncheck.png")}
//                         />
//                 </TouchableOpacity>
//                 </View>
//             }
//             <View style={{ marginTop: 5 }}>
//                 <Text style={[styles.description]}>{item.notes}</Text>
//             </View>
//         </View>

//     )
// }

// export default TodoItem

// const styles = StyleSheet.create({
//     todoItem: {
//         padding: 10,
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         borderBottomColor: "#ccc",
//         marginBottom: 10,
//     },
//     iconContainer: {
//         width: 40,
//         height: 40,
//         borderRadius: 20,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     title: {
//         fontSize: 16,
//         fontWeight: "bold",
//     },
//     time: {
//         fontSize: 14,
//         color: "#666",
//     },
//     description: {
//         fontSize: 14,
//         color: "#999",
//     },
// });
import React, { PropsWithChildren } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import moment from 'moment';
import { ITodoItem } from '@/app/screen/Home/Home';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type Iprop = PropsWithChildren<{
    item: ITodoItem
}>;

const TodoItem = ({ item }: Iprop) => {

    const renderIcon = () => {
        switch (item.category?.toLowerCase()) {
            case 'goal':
                return (
                    <View style={[styles.iconContainer, { backgroundColor: "#F9E79F" }]}>
                        <AntDesign name="Trophy" size={25} color="#403100" />
                    </View>
                );
            case 'notes':
                return (
                    <View style={[styles.iconContainer, { backgroundColor: "#DBF3E2" }]}>
                        <FontAwesome6 name="file-text" size={25} color="#194A66" />
                    </View>
                );
            case 'event':
                return (
                    <View style={[styles.iconContainer, { backgroundColor: "#E7E2F3" }]}>
                        <MaterialIcons name="event" size={25} color="#4A3780" />
                    </View>
                );
            default:
                return (
                    <View style={[styles.iconContainer, { backgroundColor: "#ccc" }]}>
                        <FontAwesome6 name="file-text" size={25} color="#194A66" />
                    </View>
                );
        }
    };

    return (
        <View style={[styles.todoItem, { opacity: item.completed ? 0.5 : 1 }]}>
            <View style={styles.leftSection}>
                {renderIcon()}
                <View style={{ flex: 1 }}>
                    <Text style={styles.title}>{item.title}</Text>
                    <View style={styles.dateTimeRow}>
                        <Text style={styles.time}>{moment(item.date).format("MMMM DD, YYYY")}</Text>
                        <Text style={styles.time}>{moment(item.time).format("h:mm A")}</Text>
                    </View>
                    {item.notes ? (
                        <Text style={styles.description}>{item.notes}</Text>
                    ) : null}
                </View>
            </View>

            <TouchableOpacity>
                <Image
                    source={item.completed
                        ? require("../../assets/images/check.png")
                        : require("../../assets/images/uncheck.png")
                    }
                />
            </TouchableOpacity>
        </View>
    );
};

export default TodoItem;

const styles = StyleSheet.create({
    todoItem: {
        padding: 10,
        borderBottomColor: "#ccc",
        borderBottomWidth: 0.5,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    leftSection: {
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
        flex: 1,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        flexWrap: 'wrap',
    },
    time: {
        fontSize: 14,
        color: "#666",
    },
    description: {
        fontSize: 14,
        color: "#999",
        marginTop: 4,
    },
    dateTimeRow: {
        flexDirection: "row",
        gap: 10,
    },
});
