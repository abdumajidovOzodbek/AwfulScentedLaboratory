import http from 'k6/http';
import { sleep } from 'k6';

export let options = {
  vus: 50,        // 50 virtual users
  duration: '30s' // run for 30 seconds
};

export default function () {
  http.get('https://m.avtoelon.uz/uz/a/show/7183747?advertPosition=1');
  sleep(1);
}