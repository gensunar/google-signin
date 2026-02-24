import { Button, Text, View } from "react-native";

import {
  GoogleSignin,
  GoogleSigninButton,
  isSuccessResponse,
} from "@react-native-google-signin/google-signin";
import { useEffect, useState } from "react";

export default function Index() {
  const [user, setUser] = useState<any>(null);

  const googleLogin = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();

      if (isSuccessResponse(userInfo)) {
        setUser(userInfo);
      } else {
        console.log("Cancelled");
      }

      console.log(userInfo);
    } catch (e) {
      console.log("Google login error", e);
    }
  };

  const googleSignOut = async () => {
    try {
      await GoogleSignin.signOut();
      setUser(null);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        "1062444958356-jl6cdpml6trv7jsan9b0f9cq5rickmd9.apps.googleusercontent.com",
      offlineAccess: true,
      forceCodeForRefreshToken: true,
    });
  }, []);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Google Sign in</Text>
      {user ? (
        <View>
          <Text>{JSON.stringify(user, null, 2)}</Text>
          <Button title="Sign Out" onPress={googleSignOut} />
        </View>
      ) : (
        <GoogleSigninButton
          size={GoogleSigninButton.Size.Wide}
          color={GoogleSigninButton.Color.Dark}
          onPress={googleLogin}
        />
      )}
    </View>
  );
}
