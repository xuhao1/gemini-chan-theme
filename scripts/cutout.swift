// Writes a mask of the foreground of each picture. Used by claude-figures.py.
// swift cutout.swift <output folder> <picture.png>...
import AppKit
import CoreImage
import Vision

let folder = URL(fileURLWithPath: CommandLine.arguments[1])
for path in CommandLine.arguments.dropFirst(2) {
  let picture = URL(fileURLWithPath: path)
  let handler = VNImageRequestHandler(ciImage: CIImage(contentsOf: picture)!)
  let request = VNGenerateForegroundInstanceMaskRequest()
  try handler.perform([request])
  guard let found = request.results?.first else { fatalError("nobody found in \(path)") }
  let mask = try found.generateScaledMaskForImage(forInstances: found.allInstances, from: handler)
  try CIContext().writePNGRepresentation(
    of: CIImage(cvPixelBuffer: mask), to: folder.appendingPathComponent(picture.lastPathComponent),
    format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
}
