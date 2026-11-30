// The kit as one script: every scene reads it from `window.LaunchKit` instead of carrying its own copy.
import * as kit from './index';

(window as unknown as {LaunchKit: typeof kit}).LaunchKit = kit;
