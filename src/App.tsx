
import RNHapticFeedback from "react-native-haptic-feedback";
import { JSX, useState } from 'react';
import { Text,StyleSheet, View,ImageSourcePropType, Image, Pressable } from 'react-native';

import type { PropsWithChildren } from 'react';
import diceone from '../assets/One.png';
import dicetwo from '../assets/Two.png';
import dicethree from '../assets/Three.png';
import dicefour from '../assets/Four.png';
import dicefive from '../assets/Five.png';
import dicesix from '../assets/Six.png';


type DiceProps=PropsWithChildren<{
  imageUrl:ImageSourcePropType
}>

const Dice=({imageUrl}:DiceProps):JSX.Element=>{
return(
  <View>
    <Image source={imageUrl} style={styles.diceImage}/>
  </View>
)
}

RNHapticFeedback.trigger("notificationSuccess", {
  enableVibrateFallback: true, // iOS: vibrate if Core Haptics unavailable
  ignoreAndroidSystemSettings: false,
});

function App() :JSX.Element{
 const [diceImage, setDiceImage]=useState<ImageSourcePropType>(diceone);

 const rollDice=()=>{
  let randomNumber=Math.floor(Math.random()*6)+1;
  switch(randomNumber){
    case 1:
      setDiceImage(diceone);
      break;
    case 2:
      setDiceImage(dicetwo);
      break;
    case 3:
      setDiceImage(dicethree);
      break;
    case 4:
      setDiceImage(dicefour);
      break;
    case 5:
      setDiceImage(dicefive);
      break;
    case 6:
      setDiceImage(dicesix);
      break;
  }
RNHapticFeedback.trigger("impactMedium");
 }
 
  return (
    <View style={styles.container}>
      <Dice imageUrl={diceImage}/>
      <Pressable >
        <Text style={styles.rollDiceBtnText} onPress={rollDice}>Roll the Dice</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
   container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF2F2',
  },
  diceContainer: {
    margin: 12,
  },
  diceImage: {
    width: 200,
    height: 200,
  },
  rollDiceBtnText: {
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderWidth: 2,
    borderRadius: 8,
    borderColor: '#E5E0FF',
    fontSize: 16,
    color: '#8EA7E9',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});

export default App;
