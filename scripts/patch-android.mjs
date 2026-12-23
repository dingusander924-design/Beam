import fs from 'node:fs/promises';
import path from 'node:path';

const androidRoot = path.resolve('android');
const manifestPath = path.join(androidRoot, 'app', 'src', 'main', 'AndroidManifest.xml');

async function exists(file) {
  try { await fs.access(file); return true; } catch { return false; }
}

async function findMainActivity(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = await findMainActivity(full);
      if (found) return found;
    } else if (/^MainActivity\.(java|kt)$/.test(entry.name)) {
      return full;
    }
  }
  return null;
}

if (!(await exists(manifestPath))) {
  throw new Error(`Android manifest not found at ${manifestPath}. Run "npx cap add android" first.`);
}

let manifest = await fs.readFile(manifestPath, 'utf8');
let foundActivity = false;
manifest = manifest.replace(/<activity\b[^>]*>/gs, (tag) => {
  if (!/MainActivity/.test(tag)) return tag;
  foundActivity = true;
  if (/android:screenOrientation=/.test(tag)) {
    return tag.replace(/android:screenOrientation="[^"]*"/, 'android:screenOrientation="landscape"');
  }
  return tag.replace(/>$/, ' android:screenOrientation="landscape">');
});
if (!foundActivity) throw new Error('Could not locate the Capacitor MainActivity entry in AndroidManifest.xml.');
await fs.writeFile(manifestPath, manifest);

const javaRoot = path.join(androidRoot, 'app', 'src', 'main', 'java');
const activityPath = await findMainActivity(javaRoot);
if (!activityPath) throw new Error('Could not locate MainActivity.java or MainActivity.kt in the generated Android project.');

const extension = path.extname(activityPath);
const original = await fs.readFile(activityPath, 'utf8');
const packageLine = original.match(/^\s*package\s+([\w.]+)\s*;?/m);
const packageName = packageLine?.[1] ?? 'com.custom.v16beam';

if (extension === '.java') {
  const source = `package ${packageName};

import android.os.Bundle;
import android.view.View;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        applyImmersiveMode();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) applyImmersiveMode();
    }

    private void applyImmersiveMode() {
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN
        );
    }
}
`;
  await fs.writeFile(activityPath, source);
} else {
  const source = `package ${packageName}

import android.os.Bundle
import android.view.View
import com.getcapacitor.BridgeActivity

class MainActivity : BridgeActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        applyImmersiveMode()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) applyImmersiveMode()
    }

    private fun applyImmersiveMode() {
        window.decorView.systemUiVisibility = (
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                or View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                or View.SYSTEM_UI_FLAG_FULLSCREEN
        )
    }
}
`;
  await fs.writeFile(activityPath, source);
}

console.log('Android configured: landscape orientation + immersive sticky full screen.');