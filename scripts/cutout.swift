// Memotong latar foto (hasil: PNG transparan berisi orangnya saja) dengan Vision bawaan macOS, tanpa layanan luar.
// Pakai: swift scripts/cutout.swift <foto> <hasil.png>   (butuh macOS 14+ dan Xcode Command Line Tools)
import CoreImage
import Foundation
import Vision

let args = CommandLine.arguments
guard args.count == 3, let image = CIImage(contentsOf: URL(fileURLWithPath: args[1])) else {
  FileHandle.standardError.write("pakai: swift scripts/cutout.swift <foto> <hasil.png>\n".data(using: .utf8)!)
  exit(1)
}
let handler = VNImageRequestHandler(ciImage: image)
let request = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([request])
guard let subject = request.results?.first else {
  FileHandle.standardError.write("tidak ada subjek yang terdeteksi di foto\n".data(using: .utf8)!)
  exit(1)
}
let masked = try subject.generateMaskedImage(ofInstances: subject.allInstances, from: handler, croppedToInstancesExtent: false)
try CIContext().writePNGRepresentation(
  of: CIImage(cvPixelBuffer: masked), to: URL(fileURLWithPath: args[2]),
  format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
