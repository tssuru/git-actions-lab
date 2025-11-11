const utils = require('../lib/string-utils');

describe('String Utilities', () => {
  
  describe('reverseString', () => {
    test('reverses simple string', () => {
      expect(utils.reverseString('hello')).toBe('olleh');
    });
    
    test('handles empty string', () => {
      expect(utils.reverseString('')).toBe('');
    });
    
    test('handles single character', () => {
      expect(utils.reverseString('a')).toBe('a');
    });
  });
  
  describe('isPalindrome', () => {
    test('identifies palindromes', () => {
      expect(utils.isPalindrome('racecar')).toBe(true);
      expect(utils.isPalindrome('A man a plan a canal Panama')).toBe(true);
    });
    
    test('identifies non-palindromes', () => {
      expect(utils.isPalindrome('hello')).toBe(false);
      expect(utils.isPalindrome('world')).toBe(false);
    });
    
    test('handles empty string', () => {
      expect(utils.isPalindrome('')).toBe(true);
    });
  });
  
  describe('countVowels', () => {
    test('counts vowels correctly', () => {
      expect(utils.countVowels('hello')).toBe(2);
      expect(utils.countVowels('aeiou')).toBe(5);
    });
    
    test('handles no vowels', () => {
      expect(utils.countVowels('bcd')).toBe(0);
    });
    
    test('handles empty string', () => {
      expect(utils.countVowels('')).toBe(0);
    });
    
    test('is case insensitive', () => {
      expect(utils.countVowels('HELLO')).toBe(2);
    });
  });
  
  describe('capitalizeWords', () => {
    test('capitalizes first letter of each word', () => {
      expect(utils.capitalizeWords('hello world')).toBe('Hello World');
    });
    
    test('handles single word', () => {
      expect(utils.capitalizeWords('hello')).toBe('Hello');
    });
    
    test('handles already capitalized', () => {
      expect(utils.capitalizeWords('Hello World')).toBe('Hello World');
    });
  });
  
  describe('removeWhitespace', () => {
    test('removes all whitespace', () => {
      expect(utils.removeWhitespace('hello world')).toBe('helloworld');
    });
    
    test('removes multiple spaces', () => {
      expect(utils.removeWhitespace('hello   world')).toBe('helloworld');
    });
    
    test('handles no whitespace', () => {
      expect(utils.removeWhitespace('hello')).toBe('hello');
    });
  });
  
  describe('truncate', () => {
    test('truncates long strings', () => {
      expect(utils.truncate('hello world', 8)).toBe('hello...');
    });
    
    test('does not truncate short strings', () => {
      expect(utils.truncate('hello', 10)).toBe('hello');
    });
    
    test('handles exact length', () => {
      expect(utils.truncate('hello', 5)).toBe('hello');
    });
  });
  
  describe('countWords', () => {
    test('counts words correctly', () => {
      expect(utils.countWords('hello world')).toBe(2);
    });
    
    test('handles multiple spaces', () => {
      expect(utils.countWords('hello   world')).toBe(2);
    });
    
    test('handles empty string', () => {
      expect(utils.countWords('')).toBe(0);
    });
    
    test('handles single word', () => {
      expect(utils.countWords('hello')).toBe(1);
    });
  });
  
  describe('toSnakeCase', () => {
    test('converts to snake case', () => {
      expect(utils.toSnakeCase('helloWorld')).toBe('hello_world');
    });
    
    test('handles spaces', () => {
      expect(utils.toSnakeCase('hello world')).toBe('hello_world');
    });
    
    test('handles already snake case', () => {
      expect(utils.toSnakeCase('hello_world')).toBe('hello_world');
    });
  });
  
  describe('toCamelCase', () => {
    test('converts to camel case', () => {
      expect(utils.toCamelCase('hello world')).toBe('helloWorld');
    });
    
    test('handles snake case', () => {
      expect(utils.toCamelCase('hello_world')).toBe('helloWorld');
    });
    
    test('handles already camel case', () => {
      expect(utils.toCamelCase('helloWorld')).toBe('helloworld');
    });
  });
});
