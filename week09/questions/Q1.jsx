// Question 1 – Forms in React Native

export default function Q1() {
  return (
    <div className="question">
      <h2>Question 1: Forms in React Native</h2>

      <div className="question-text">
        <p>
          React Native does not have a <code>&lt;form&gt;</code> element. Looking at the login
          form you built in Prac 6 (<code>LoginForm.jsx</code>), explain how you would rebuild
          it for a mobile app.
        </p>
        <p>
          Which React Native components would replace <code>&lt;form&gt;</code>,{' '}
          <code>&lt;input type="text"&gt;</code>, and <code>&lt;button&gt;</code>? How would
          you handle the submit action without an <code>onSubmit</code> event?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
<p className="todo">In React Native, I would use <code>View</code> as the container,
  <code>TextInput</code> instead of an HTML input, and
  <code>Pressable</code> or <code>Button</code> instead of a button.
  The input values would be controlled with React&apos;s <code>useState</code>.
  Because React Native does not have a form <code>onSubmit</code> event, I
  would call the login function from the button&apos;s <code>onPress</code>
  event.
</p>

<pre>{`<Pressable onPress={handleLogin}>
  <Text>Log in</Text>
</Pressable>`}</pre>
      </div>
    </div>
  )
}
