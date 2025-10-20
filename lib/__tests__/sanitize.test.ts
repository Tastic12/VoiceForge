import { toSafeFilename, generateVoiceoverFilename } from '../sanitize';

describe('sanitize utilities', () => {
  describe('toSafeFilename', () => {
    it('should convert string to safe filename', () => {
      expect(toSafeFilename('Hello World')).toBe('hello-world.mp3');
    });

    it('should handle special characters', () => {
      expect(toSafeFilename('Test@#$%File!')).toBe('test-file.mp3');
    });

    it('should remove leading and trailing dashes', () => {
      expect(toSafeFilename('---test---')).toBe('test.mp3');
    });

    it('should handle custom extensions', () => {
      expect(toSafeFilename('myfile', 'wav')).toBe('myfile.wav');
    });

    it('should handle empty string', () => {
      expect(toSafeFilename('')).toBe('.mp3');
    });

    it('should handle consecutive special characters', () => {
      expect(toSafeFilename('test!!!file')).toBe('test-file.mp3');
    });
  });

  describe('generateVoiceoverFilename', () => {
    it('should generate filename with title and voice', () => {
      const filename = generateVoiceoverFilename(
        'This is a test',
        'Rachel'
      );
      expect(filename).toMatch(/this-is-a-test-rachel-\d{8}-\d{4}\.mp3/);
    });

    it('should truncate long titles', () => {
      const longTitle = 'a'.repeat(100);
      const filename = generateVoiceoverFilename(longTitle, 'Josh');
      expect(filename.length).toBeLessThan(60); // Should be truncated
    });
  });
});

