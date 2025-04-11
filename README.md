# @datacomvn/file-opener

React Native file opener của Datacom Vietnam

## Installation

```sh
npm install @datacomvn/file-opener react-native-nitro-modules

> `react-native-nitro-modules` là bắt buộc vì thư viện này phụ thuộc vào [Nitro Modules](https://nitro.margelo.com/).
```

## Usage

```js
import { openFile } from '@datacomvn/file-opener';

// Mở file với đường dẫn cụ thể
const result = await openFile({
  path: '/path/to/your/file.pdf',
  mimeType: 'application/pdf'
});

// Kiểm tra kết quả
if (result.success) {
  console.log('File đã được mở thành công');
} else {
  console.error('Không thể mở file:', result.error);
}
```

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
