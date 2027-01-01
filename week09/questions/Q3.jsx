// Question 3 – Security Audit Using JWT

export default function Q3() {
  return (
    <div className="question">
      <h2>Question 3: Security Audit</h2>

      <div className="question-text">
        <p>A teammate has written the following React Native code to save the JWT after login:</p>
        <pre><code>{`import AsyncStorage from '@react-native-async-storage/async-storage'

async function saveToken(token) {
  await AsyncStorage.setItem('jwt', token)
}`}</code></pre>
        <p>
          Identify the security concern with this approach. What should be used instead, and
          why is it more secure on both iOS and Android?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p className="todo">The security problem is that AsyncStorage is not encrypted. If the device
  data or a backup is accessed, an attacker could read the JWT and use it to
  access the user&apos;s account.
    I would use <code>expo-secure-store</code> instead. It stores the token using
  the iOS Keychain and Android Keystore. These are protected operating-system
  storage systems, so they provide stronger protection for sensitive tokens
  on both platforms.
  </p>
      </div>
    </div>
  )
}
