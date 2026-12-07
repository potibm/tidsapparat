import * as Sentry from "@sentry/react";
import { AdminApp } from "@admin/Admin";

function App() {
  return (
    <div className="App">
      <Sentry.ErrorBoundary
        fallback={<p>A serious error has occurred. Please reload the page.</p>}
      >
        <AdminApp />
      </Sentry.ErrorBoundary>
    </div>
  );
}

export default App;
