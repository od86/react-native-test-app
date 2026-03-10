import { StyleSheet, Button, Alert, Text, View } from "react-native";

function easyQuestionGen() {
  console.log("easyQuestionGen - called! BET");
}

function mediumQuestionGen() {
  console.log("mediumQuestionGen - called! BET");
}

function hardQuestionGen() {
  console.log("hardQuestionGen - called! BET");
}

const homepageContent = () => {
  return (
    <View style={homepageStyles.container}>
      <View>
        <Text style={homepageStyles.title}>CoolMathGames</Text>
      </View>
      <View style={homepageStyles.buttons}>
        <View style={homepageStyles.easyButton}>
          <Button title="Easy" color="white" onPress={() => easyQuestionGen() }/>
        </View>
        <View style={homepageStyles.mediumButton}>
          <Button title="Medium" color="white" onPress={() => mediumQuestionGen() }/>
        </View>
        <View style={homepageStyles.hardButton}>
          <Button title="Hard" color="white" onPress={() => hardQuestionGen() }/>
        </View>
      </View>
      <View>
        <Text style={homepageStyles.title}>Questions here</Text>
      </View>
    </View>
  );
}

const homepageStyles = StyleSheet.create({
  container: {
    backgroundColor: "lightblue",
    height: "100%",
    gap: 96,
    padding: 32
  },
  title: {
    fontSize: 48,
    textAlign: "center"
  },
  buttons: {
    gap: 32,
    alignItems: "center"
  },
  easyButton: {
    backgroundColor: "green",
    width: 300,
    height: 100,
    justifyContent: "center",
    borderRadius: 30
  },
  mediumButton: {
    backgroundColor: "orange",
    width: 300,
    height: 100,
    justifyContent: "center",
    borderRadius: 30
  },
  hardButton: {
    backgroundColor: "red",
    width: 300,
    height: 100,
    justifyContent: "center",
    borderRadius: 30,
    fontSize: 90,
  }
})

export default homepageContent;
