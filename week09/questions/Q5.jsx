// Question 5 – Web to React Native Syntax

export default function Q5() {
  return (
    <div className="question">
      <h2>Question 5: Web to Native Syntax</h2>

      <div className="question-text">
        <p>
          Here is a simple <code>ReviewCard</code> component written for the web:
        </p>
        <pre><code>{`export default function ReviewCard({ title, body, rating }) {
  return (
    <div className="card">
      <p className="card-title">{title}</p>
      <p>{body}</p>
      <p className="rating">Rating: {rating}/5</p>
    </div>
  )
}`}</code></pre>
        <p>
          Rewrite this component using React Native primitives. Replace <code>div</code> with{' '}
          <code>View</code> and <code>p</code> with <code>Text</code>. Replace the{' '}
          <code>className</code> styling with a <code>StyleSheet.create</code> object and
          apply styles using the <code>style</code> prop.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p className="todo">In React Native, the HTML div element is replaced with View and the p
  elements are replaced with Text. CSS className values are replaced with
  styles created using StyleSheet.create and applied with the style prop.</p>
  <pre>
  <code>{`import { View, Text, StyleSheet } from 'react-native';

export default function ReviewCard({ title, body, rating }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      <Text style={styles.rating}>Rating: {rating}/5</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    margin: 8,
    backgroundColor: '#ffffff',
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  body: {
    marginTop: 8,
  },
  rating: {
    marginTop: 8,
    color: '#555555',
  },
});`}</code>
</pre>
      </div>
    </div>
  )
}
