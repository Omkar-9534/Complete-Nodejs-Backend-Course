import {
  writeFile,
  readFile,
  rename,
  copyFile,
  cp,
  unlink,
  rm,
  rmdir,
  mkdir,
  statfs,
} from "node:fs/promises";

// rename("Omkar_image_copy.jpeg", "Omkar_image.jpeg");
// console.log("File renamed successfully!");
// in destination we can also give the path of the file where we want to copy the file
// copyFile("Omkar_image.jpeg", "./src/Omkar_image_copy.jpeg");
// console.log("File copied successfully!");

// cp is the method to copy the file or folder ie directory from one location to another location
// cp("./src", "C:\\Users\\Omkar\\Desktop\\src", { recursive: true });

// we can move the file by using rename method also ver and re name it we can also move the file to another location by giving the path of the destination where we want to move the file
// rename("Omkar_image.jpeg", "./src/Omkar_image.jpeg");
// console.log("File moved successfully!");

// for deleting the file we can use unlink method //IMP POINT <IS> that  we do not undo the delete operation so be careful while using this method
// unlink("./src/Omkar_image_copy.jpeg");

// how to delet directory or folder we can use rm method to delete the directory or folder but we have to give the recursive option true to delete the directory or folder
// rm("./src", { recursive: true });
// rmdir("./src", { recursive: true });

// for create file we can use writeFile method and for read the file we can use readFile method or appendFile method to append the data in the file, also we can create empty file by using writeFile method and appendFile method but we have to give the empty string in the second argument of the method
// writeFile("./src/new_file.txt", "");
// appendFile("./src/script.css", "");

//for create directory we can use mkdir method and for read the directory we can use readdir method
//  mkdir("new_directory");

// stats is the method to get the information about the file or directory like size, created time, modified time, etc
// const stats = await statfs("./src");
// console.log(stats);

// watch is the method to watch the file or directory for changes like create, delete, modify, etc
// import { watch } from "node:fs";

// watch("file.txt", (eventType, filename) => {
//   if (eventType === "change") {
//     readFile("file.txt", "utf-8")
//       .then((data) => {
//         console.log(`File content: ${data}`);
//       })
//       .catch((err) => {
//         console.error(`Error reading file: ${err}`);
//       });
//   }
//   //   console.log(`Event type: ${eventType}, Filename: ${filename}`);
// });

// console.log("Watching for file changes...");