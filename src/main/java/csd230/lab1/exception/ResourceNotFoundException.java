package csd230.lab1.exception;

/**
 * Thrown when an item (book, laptop, magazine...) with the given id does not exist.
 * One class is enough for every product type: only the name of the item changes in the message.
 * It extends RuntimeException, so it does not need to be declared with "throws".
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String resource, Long id) {
        super("Could not find " + resource + " with ID: " + id);
    }
}
