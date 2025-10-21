export default async function fetchServerSideProps() {
  return {
    buildDate: new Date().toISOString(),
  };
}
